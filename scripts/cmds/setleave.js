const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: { name: "setleave", aliases: ["setl"], version: "1.7", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "custom", role: 1, countDown: 3, guide: "{pn} <leave text> | {pn} off" },
  onStart: async ({ bot, message, args, config }) => {
    const value = args.join(" ").trim();
    if (!value) return bot.sendMessage(message.chat.id, "Usage: /setleave <text>\nPlaceholders: {userName}, {groupName}\nUse /setleave off to disable.");
    config.settings ||= {};
    config.settings.sendLeaveMessage = value.toLowerCase() !== "off";
    config.settings.leaveMessage = value.toLowerCase() === "off" ? "" : value;
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save: " + error.message); }
    return bot.sendMessage(message.chat.id, value.toLowerCase() === "off" ? "✅ Leave message disabled." : "✅ Leave message updated.");
  }
};
