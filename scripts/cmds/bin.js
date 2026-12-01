const axios = require("axios");
const fs = require("fs");
const path = require("path");

module.exports = {
  config: {
    name: "pastebin",
    aliases: ["bin"],
    version: "1.4",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Upload a command's code to Pastebin.",
    longDescription: "Uploads the raw source code of any command to a Pastebin service and returns the raw link.",
    category: "utility",
    guide: "{pn} <commandName>"
  },
  onStart: async function ({ message, args }) {
    const cmdName = path.basename(String(args[0] || "").replace(/\.js$/i, ""));
    if (!cmdName || !/^[\w.-]+$/.test(cmdName)) return message.reply("❌ | Please provide a valid command name.");
    const base = path.resolve(__dirname);
    const file = path.resolve(base, cmdName + ".js");
    if (!file.startsWith(base + path.sep) || !fs.existsSync(file)) return message.reply("❌ | Command not found.");
    try {
      const code = fs.readFileSync(file, "utf8");
      const apiUrl = Buffer.from("aHR0cHM6Ly9hcnlhbmFwaS51cC5yYWlsd2F5LmFwcC9hcGkvcGFzdGViaW4=", "base64").toString("utf8");
      const response = await axios.get(apiUrl, { params: { content: code, title: cmdName + ".js source code" }, timeout: 20000 });
      if (response.data?.status === 0 && response.data.raw) return message.reply("✅ | Raw Link: " + response.data.raw);
      return message.reply("❌ | Failed to upload content. Please try again later.");
    } catch (error) {
      console.error("[pastebin]", error.message);
      return message.reply("❌ | Upload failed.");
    }
  }
};
