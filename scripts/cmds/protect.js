const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: {
    name: "protect",
    version: "3.1",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    role: 1,
    shortDescription: "Protect the group title from unauthorized changes",
    category: "group",
    guide: "{pn} on/off"
  },
  onStart: async ({ bot, message, args, config }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    const action = String(args[0] || "").toLowerCase();
    if (!["on","off"].includes(action)) return bot.sendMessage(message.chat.id, "Usage: /protect on OR /protect off");
    config.protectChats = Array.isArray(config.protectChats) ? config.protectChats : [];
    const id = String(message.chat.id);
    if (action === "off") {
      config.protectChats = config.protectChats.filter(item => String(item.chatId) !== id);
      save(config);
      return bot.sendMessage(message.chat.id, "🔓 Group title protection disabled.");
    }
    const me = await bot.getMe();
    const botMember = await bot.getChatMember(message.chat.id, me.id).catch(() => null);
    if (!["administrator","creator"].includes(botMember?.status)) {
      return bot.sendMessage(message.chat.id, "❌ Make the bot an administrator so it can restore unauthorized title changes.");
    }
    const chat = await bot.getChat(message.chat.id);
    const existing = config.protectChats.find(item => String(item.chatId) === id);
    if (existing) existing.title = chat.title || "";
    else config.protectChats.push({ chatId: id, title: chat.title || "" });
    save(config);
    return bot.sendMessage(message.chat.id, "🛡️ Group title protection enabled. Admins may change the title; unauthorized changes will be reverted. Telegram does not expose nickname/theme/emoji locking.");
  },
  onChat: async ({ bot, rawMessage, config }) => {
    if (!rawMessage?.new_chat_title || !rawMessage.chat) return;
    const setting = (config.protectChats || []).find(item => String(item.chatId) === String(rawMessage.chat.id));
    if (!setting) return;
    const member = await bot.getChatMember(rawMessage.chat.id, rawMessage.from?.id).catch(() => null);
    if (["administrator","creator"].includes(member?.status)) {
      setting.title = rawMessage.new_chat_title;
      try { save(config); } catch {}
      return;
    }
    try {
      await bot.setChatTitle(rawMessage.chat.id, setting.title);
      await bot.sendMessage(rawMessage.chat.id, "🛡️ Unauthorized group title change was reverted.");
    } catch (error) {
      console.error("[PROTECT_TITLE]", error.message);
    }
  }
};
