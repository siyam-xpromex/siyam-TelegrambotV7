const fs = require("fs");
const path = require("path");
module.exports = {
  config: { name: "loadconfig", version: "1.0", author: "SIYAM", category: "owner", role: 2, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message, config }) => {
    try {
      const file = path.join(__dirname, "..", "..", "config.json");
      if (!fs.existsSync(file)) return bot.sendMessage(message.chat.id, "ℹ️ No local config.json exists. Environment-based settings remain active.");
      const fresh = JSON.parse(fs.readFileSync(file, "utf8"));
      for (const key of Object.keys(config)) delete config[key];
      Object.assign(config, fresh);
      if (process.env.TELEGRAM_OWNER_ID) config.ownerId = process.env.TELEGRAM_OWNER_ID;
      if (process.env.TELEGRAM_ADMIN_IDS) config.adminIds = process.env.TELEGRAM_ADMIN_IDS.split(",").map(value => value.trim()).filter(Boolean);
      if (process.env.TELEGRAM_BOT_USERNAME) config.botUsername = process.env.TELEGRAM_BOT_USERNAME.replace(/^@/, "");
      if (process.env.TELEGRAM_OWNER_USERNAME) config.ownerUsername = process.env.TELEGRAM_OWNER_USERNAME.replace(/^@/, "");
      if (process.env.TELEGRAM_PREFIX) config.prefix = process.env.TELEGRAM_PREFIX;
      if (process.env.TELEGRAM_EVENT_LOG_CHAT_ID) config.eventLogChatId = process.env.TELEGRAM_EVENT_LOG_CHAT_ID;
      global.GoatBot.config = config;
      return bot.sendMessage(message.chat.id, "✅ Configuration reloaded.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Config reload failed: " + error.message);
    }
  }
};
