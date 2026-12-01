const fs = require("fs");
const path = require("path");
const axios = require("axios");

module.exports = {
  config: {
    name: "cl",
    version: "2.0",
    role: 2,
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    description: "Generate Gist from code or bot files",
    category: "convert",
    guide: "{pn} [file] | Reply to code",
    countDown: 1
  },
  onStart: async function ({ bot, message, args, event }) {
    const formatMsg = text => "» 👑 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑\n───────────────\n  " + text;
    try {
      let fileName = args[0] || "";
      let code = "";
      if (event.messageReply?.body) {
        code = event.messageReply.body;
        if (!fileName) fileName = "gist_" + Date.now() + ".js";
      } else if (fileName) {
        const isEvent = args[0] === "-e" || args[1] === "-e";
        if (isEvent) fileName = args[0] === "-e" ? args[1] : args[2];
        if (!fileName) return message.reply(formatMsg("⚠️ File name missing."));
        if (!fileName.endsWith(".js")) fileName += ".js";
        const root = path.resolve(__dirname, isEvent ? "../events" : ".");
        const target = path.resolve(root, fileName);
        if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) return message.reply(formatMsg("❌ " + fileName + " not found."));
        code = fs.readFileSync(target, "utf8");
      } else return message.reply(formatMsg("⚠️ Reply to code or give a file name."));
      if (!fileName.endsWith(".js")) fileName += ".js";
      const endpoint = await axios.get("https://raw.githubusercontent.com/Saim-x69x/sakura/main/ApiUrl.json", { timeout: 15000 });
      const base = endpoint.data?.gist;
      if (!base) throw new Error("Gist endpoint unavailable");
      const result = await axios.post(base.replace(/\/$/, "") + "/gist", { code: encodeURIComponent(code), nam: fileName }, { timeout: 30000 });
      const url = result.data?.data;
      if (!url) throw new Error("No gist URL returned");
      return message.reply(formatMsg("🔗 Gist Link:\n" + url));
    } catch (error) {
      console.error("[cl]", error.message);
      return message.reply(formatMsg("❌ Failed to create gist."));
    }
  }
};
