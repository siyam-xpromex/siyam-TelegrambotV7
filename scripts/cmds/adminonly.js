const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");

module.exports = {
  config: {
    name: "adminonly",
    aliases: ["adonly", "onlyad", "onlyadmin", "vip"],
    version: "3.2",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 2,
    description: { en: "Toggle admin-only mode" },
    category: "owner",
    guide: "{pn} on | off"
  },
  onStart: async function ({ bot, message, args, config }) {
    const action = String(args[0] || "").toLowerCase();
    if (!["on", "off"].includes(action)) {
      return bot.sendMessage(message.chat.id, "Usage: /adminonly on OR /adminonly off");
    }
    config.adminOnly = config.adminOnly || {};
    config.adminOnly.enabled = action === "on";
    try {
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    } catch (error) {
      return bot.sendMessage(message.chat.id, `❌ Could not save setting: ${error.message}`);
    }
    return bot.sendMessage(message.chat.id, action === "on"
      ? "🔐 ADMIN-ONLY MODE ENABLED\nOnly the Owner and configured Admins can use the bot."
      : "🔓 ADMIN-ONLY MODE DISABLED\nRegular users can use the bot again.");
  }
};
