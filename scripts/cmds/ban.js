module.exports = {
  config: {
    name: "ban",
    version: "1.4",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 1,
    description: {
      en: "Ban user from group chat"
    },
    category: "box chat",
    guide: {
      en: "{pn} <user ID> [reason]\n{pn} unban <user ID>"
    }
  },
  onStart: async function ({ bot, message, args }) {
    const chatId = message.chat.id;
    const action = String(args[0] || "").toLowerCase();
    const targetArg = action === "unban" ? args[1] : args[0];
    const target = message.reply_to_message?.from?.id || (targetArg && /^-?\\d+$/.test(targetArg) ? Number(targetArg) : null);
    if (!target) {
      return bot.sendMessage(chatId, "⚠️ Reply to a user's message or provide their numeric Telegram user ID.");
    }
    if (target === message.from.id) return bot.sendMessage(chatId, "❌ You cannot ban yourself.");
    if (target === (await bot.getMe()).id) return bot.sendMessage(chatId, "❌ The bot cannot ban itself.");
    try {
      if (action === "unban") {
        await bot.unbanChatMember(chatId, target, { only_if_banned: true });
        return bot.sendMessage(chatId, `✅ User ${target} has been unbanned.`);
      }
      const reason = args.slice(1).join(" ").trim() || "No reason supplied";
      await bot.banChatMember(chatId, target);
      return bot.sendMessage(chatId, `🚫 User ${target} banned.\nReason: ${reason}`);
    } catch (error) {
      return bot.sendMessage(chatId, `❌ Ban action failed. Make sure the bot is an administrator with ban permissions.\n${error.message}`);
    }
  }
};
