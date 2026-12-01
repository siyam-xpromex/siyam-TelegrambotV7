const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
const reactions = ["❤️","🔥","😂","👍","🥰","✨","💯"];
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: { name: "autoreact", version: "𝟏.𝟎", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "automation", role: 1, countDown: 3, guide: "{pn} on [emoji] | {pn} off" },
  onStart: async ({ bot, message, args, config }) => {
    const chatId = String(message.chat.id);
    config.autoReactChats = Array.isArray(config.autoReactChats) ? config.autoReactChats : [];
    const action = String(args[0] || "").toLowerCase();
    if (action === "off") {
      config.autoReactChats = config.autoReactChats.filter(item => String(item.chatId) !== chatId);
      save(config);
      return bot.sendMessage(message.chat.id, "⛔ Auto reaction disabled for this chat.");
    }
    if (action !== "on") return bot.sendMessage(message.chat.id, "Usage: /autoreact on [emoji] OR /autoreact off");
    const emoji = reactions.includes(args[1]) ? args[1] : "❤️";
    const existing = config.autoReactChats.find(item => String(item.chatId) === chatId);
    if (existing) existing.emoji = emoji;
    else config.autoReactChats.push({ chatId, emoji });
    save(config);
    return bot.sendMessage(message.chat.id, "✅ Auto reaction enabled: " + emoji);
  },
  onChat: async ({ bot, message, config }) => {
    if (!message.chat || !message.from || message.from.is_bot) return;
    const setting = (config.autoReactChats || []).find(item => String(item.chatId) === String(message.chat.id));
    if (!setting) return;
    try { await bot.setMessageReaction(message.chat.id, message.message_id, [{ type: "emoji", emoji: setting.emoji || "❤️" }]); } catch {}
  }
};
