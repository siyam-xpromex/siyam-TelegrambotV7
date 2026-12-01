module.exports = {
  config: { name: "setname", version: "1.0", author: "SIYAM", category: "box", role: 1, countDown: 5, guide: "{pn} <new group name>" },
  onStart: async ({ bot, message, args }) => {
    const title = args.join(" ").trim();
    if (!title) return bot.sendMessage(message.chat.id, "Usage: /setname <new group name>");
    try {
      await bot.setChatTitle(message.chat.id, title.slice(0,128));
      return bot.sendMessage(message.chat.id, "✅ Group name updated.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Bot admin permission is required to change the group name.");
    }
  }
};
