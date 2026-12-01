const fs = require("fs");
const path = require("path");
module.exports = {
  config: { name: "loadconfig", version: "1.0", author: "SIYAM", category: "owner", role: 2, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message, config }) => {
    try {
      const file = path.join(__dirname, "..", "..", "config.json");
      const fresh = JSON.parse(fs.readFileSync(file, "utf8"));
      for (const key of Object.keys(config)) delete config[key];
      Object.assign(config, fresh);
      global.GoatBot.config = config;
      return bot.sendMessage(message.chat.id, "✅ Configuration reloaded.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Config reload failed: " + error.message);
    }
  }
};
