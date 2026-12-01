const fs = require("fs");
const path = require("path");
const { createGist } = require("../../bot/gist");

module.exports = {
  config: {
    name: "cl",
    version: "2.0",
    role: 2,
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    description: "Generate a GitHub Gist from code or bot files",
    category: "convert",
    guide: "{pn} [file] | Reply to code",
    countDown: 1
  },
  onStart: async function ({ message, args, event }) {
    const formatMsg = text => "» 👑 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑\n───────────────\n  " + text;
    try {
      let fileName = "";
      let code = "";
      const replyBody = event.messageReply?.body;
      if (replyBody) {
        fileName = String(args[0] || ("gist_" + Date.now() + ".js"));
        code = replyBody;
      } else {
        const values = [...args];
        const isEvent = values[0] === "-e";
        if (isEvent) values.shift();
        fileName = values[0] || "";
        if (!fileName) return message.reply(formatMsg("⚠️ File name missing."));
        if (!fileName.endsWith(".js")) fileName += ".js";
        const root = path.resolve(__dirname, isEvent ? "../events" : ".");
        const target = path.resolve(root, fileName);
        if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) {
          return message.reply(formatMsg("❌ " + fileName + " not found."));
        }
        code = fs.readFileSync(target, "utf8");
      }
      if (!fileName.endsWith(".js")) fileName += ".js";
      const url = await createGist({ filename: fileName, content: code, description: "SIYAM Telegram Bot source snippet" });
      return message.reply(formatMsg("🔗 GitHub Gist Link:\n" + url));
    } catch (error) {
      console.error("[cl]", error.message);
      return message.reply(formatMsg("❌ Failed to create Gist: " + error.message));
    }
  }
};
