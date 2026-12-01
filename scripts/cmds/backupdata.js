const fs = require("fs");
const path = require("path");
module.exports = {
  config: { name: "backupdata", version: "1.3", category: "owner", role: 2, countDown: 10, guide: "{pn}" },
  onStart: async ({ bot, message, config }) => {
    const root = path.join(__dirname, "..", "..");
    const backup = {
      createdAt: new Date().toISOString(),
      config: { ...config, telegramToken: "[REDACTED]" },
      users: {},
      threads: {}
    };
    for (const [key, file] of [["users","users.json"],["threads","threads.json"]]) {
      try { backup[key] = JSON.parse(fs.readFileSync(path.join(root,"database",file),"utf8")); } catch {}
    }
    const buffer = Buffer.from(JSON.stringify(backup, null, 2));
    return bot.sendDocument(message.chat.id, buffer, { caption: "🔐 Owner database backup (bot token redacted)." }, { filename: "telegram-bot-backup.json", contentType: "application/json" });
  }
};
