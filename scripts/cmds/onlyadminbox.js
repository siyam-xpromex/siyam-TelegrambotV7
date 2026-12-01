const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: {
    name: "onlyadminbox",
    aliases: ["onlyadbox", "adboxonly", "adminboxonly"],
    version: "1.3",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "box chat",
    role: 2,
    countDown: 3,
    guide: "{pn} on | {pn} off"
  },
  onStart: async ({ bot, message, args, config }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    const action = String(args[0] || "").toLowerCase();
    if (!["on","off"].includes(action)) return bot.sendMessage(message.chat.id, "Usage: /onlyadminbox on OR /onlyadminbox off");
    config.adminOnlyChats = Array.isArray(config.adminOnlyChats) ? config.adminOnlyChats.map(String) : [];
    const id = String(message.chat.id);
    if (action === "on" && !config.adminOnlyChats.includes(id)) config.adminOnlyChats.push(id);
    if (action === "off") config.adminOnlyChats = config.adminOnlyChats.filter(chatId => chatId !== id);
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save setting: " + error.message); }
    return bot.sendMessage(message.chat.id, action === "on" ? "🔒 This group is now admin-only." : "🔓 Admin-only mode disabled for this group.");
  }
};
