module.exports = {
  config: { name: "del", version: "1.0", author: "SIYAM", category: "moderation", role: 1, countDown: 2, guide: "{pn} (reply to a message)" },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message;
    if (!target) return bot.sendMessage(message.chat.id, "Reply to a message with /del to delete it.");
    try {
      await bot.deleteMessage(message.chat.id, target.message_id);
      return bot.deleteMessage(message.chat.id, message.message_id).catch(() => null);
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Delete failed. The bot needs administrator permission and the message must be within Telegram's deletion time limit.");
    }
  }
};
