module.exports = {
  config: { name: "clear", version: "1.0", author: "SIYAM", category: "moderation", role: 1, countDown: 5, guide: "{pn} [1-10]" },
  onStart: async ({ bot, message, args }) => {
    const count = Number(args[0] || 1);
    if (!Number.isInteger(count) || count < 1 || count > 10) return bot.sendMessage(message.chat.id, "Usage: /clear [1-10]");
    let deleted = 0;
    for (let i = 1; i <= count; i++) {
      try { await bot.deleteMessage(message.chat.id, message.message_id - i); deleted++; }
      catch {}
    }
    try { await bot.deleteMessage(message.chat.id, message.message_id); } catch {}
    if (!deleted) return bot.sendMessage(message.chat.id, "No recent messages could be deleted. Bot admin permission may be required.");
  }
};
