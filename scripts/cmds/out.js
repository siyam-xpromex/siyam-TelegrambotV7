module.exports = {
  config: { name: "out", version: "2.0", category: "owner", role: 2, countDown: 5, guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command only works in groups.");
    await bot.sendMessage(message.chat.id, "👋 Owner requested the bot to leave this group.");
    return bot.leaveChat(message.chat.id);
  }
};
