const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: { name: "setwelcome", aliases: ["setwc"], version: "1.7", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "custom", role: 1, countDown: 3, guide: "{pn} <welcome text> | {pn} off" },
  onStart: async ({ bot, message, args, config }) => {
    const value = args.join(" ").trim();
    if (!value) return bot.sendMessage(message.chat.id, "Usage: /setwelcome <text>\nPlaceholders: {userName}, {groupName}, {addedBy}\nUse /setwelcome off to disable.");
    config.settings ||= {};
    config.settings.welcomeMessage = value.toLowerCase() === "off" ? "" : value;
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save: " + error.message); }
    return bot.sendMessage(message.chat.id, value.toLowerCase() === "off" ? "✅ Welcome message disabled." : "✅ Welcome message updated.");
  }
};
