module.exports = {
  config: { name: "kick", version: "1.7", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "Group Management", role: 1, countDown: 5, guide: "{pn} (reply to user) | {pn} <user ID>" },
  onStart: async ({ bot, message, args }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    const target = message.reply_to_message?.from?.id || (/^\d+$/.test(args[0] || "") ? Number(args[0]) : null);
    if (!target) return bot.sendMessage(message.chat.id, "Reply to a user's message or provide their numeric Telegram user ID.");
    if (target === message.from.id) return bot.sendMessage(message.chat.id, "❌ You cannot kick yourself.");
    try {
      await bot.banChatMember(message.chat.id, target);
      await bot.unbanChatMember(message.chat.id, target, { only_if_banned: true });
      return bot.sendMessage(message.chat.id, "👢 User " + target + " was removed from the group.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Kick failed. The bot needs admin ban permissions.\n" + error.message);
    }
  }
};
