const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: {
    name: "adminonly",
    aliases: ["adonly", "onlyad", "onlyadmin", "vip"],
    version: "3.2",
    countDown: 5,
    role: 1,
    description: { en: "Toggle admin-only mode for this chat" },
    category: "owner",
    guide: "{pn} on | off"
  },
  onStart: async function ({ bot, message, args, config }) {
    const action = String(args[0] || "").toLowerCase();
    if (!["on","off"].includes(action)) return bot.sendMessage(message.chat.id, "Usage: /adminonly on OR /adminonly off");
    config.adminOnlyChats = Array.isArray(config.adminOnlyChats) ? config.adminOnlyChats.map(String) : [];
    const id = String(message.chat.id);
    if (action === "on" && !config.adminOnlyChats.includes(id)) config.adminOnlyChats.push(id);
    if (action === "off") config.adminOnlyChats = config.adminOnlyChats.filter(chatId => chatId !== id);
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save setting: " + error.message); }
    return bot.sendMessage(message.chat.id, action === "on"
      ? "🔒 ADMIN-ONLY MODE ENABLED FOR THIS CHAT."
      : "🔓 ADMIN-ONLY MODE DISABLED FOR THIS CHAT.");
  }
};
