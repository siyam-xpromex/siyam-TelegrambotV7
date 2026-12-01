const fs = require("fs");
const path = require("path");
const { createGist } = require("../../bot/gist");

module.exports = {
  config: {
    name: "pastebin",
    aliases: ["bin"],
    version: "1.4",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Upload a command's code and return a shareable link.",
    longDescription: "Creates a public GitHub Gist from an editable command file.",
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
      const url = await createGist({ filename: cmdName + ".js", content: code, description: "SIYAM Telegram Bot command source" });
      return message.reply("✅ | GitHub Gist Link:\n" + url);
    } catch (error) {
      console.error("[pastebin]", error.message);
      return message.reply("❌ | Upload failed: " + error.message);
    }
  }
};
