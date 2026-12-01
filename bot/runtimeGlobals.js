const path = require("path");
const { createStore } = require("./jsonStore");

function initializeGlobals(root, config) {
  global.config = config;
  global.GoatBot = global.GoatBot || { onEvent: [], commands: new Map(), events: [], onReaction: new Map(), onReply: new Map() };
  global.GoatBot.config = config;
  global.GoatBot.onReaction ||= new Map();
  global.GoatBot.onReply ||= new Map();
  const usersData = createStore(path.join(root, "database", "users.json"), { data: {}, name: "Unknown" });
  const threadsData = createStore(path.join(root, "database", "threads.json"), { data: {}, settings: {}, members: [], adminIDs: [], threadName: "" });
  const getTime = (format = "HH:mm:ss") => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit",
      day: "2-digit", month: "2-digit", year: "numeric", hourCycle: "h23"
    }).formatToParts(now);
    const values = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return format.replace(/YYYY/g, values.year).replace(/MM/g, values.month).replace(/DD/g, values.day)
      .replace(/HH/g, values.hour).replace(/mm/g, values.minute).replace(/ss/g, values.second);
  };
  global.utils = {
    getTime,
    randomString: (length = 10) => Array.from({length}, () => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random()*62)]).join(""),
    randomNumber: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    getExtFromMimeType: mime => ({ "image/jpeg":".jpg", "image/png":".png", "video/mp4":".mp4", "audio/mpeg":".mp3" }[mime] || ".bin"),
    getStreamFromURL: async url => {
      const axios = require("axios");
      const response = await axios.get(url, { responseType: "stream", timeout: 30000, maxRedirects: 5 });
      return response.data;
    },
    jsonStringifyColor: value => JSON.stringify(value, null, 2)
  };
  global.nodemodule = global.nodemodule || {};
  for (const name of ["axios", "fs", "path"]) {
    try { global.nodemodule[name] = require(name); } catch {}
  }
  return { usersData, threadsData };
}
module.exports = { initializeGlobals };
