module.exports = {
  config: { name: "groupname", version: "1.1.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "box", role: 1, countDown: 5, guide: "{pn} <new group name>" },
  onStart: async ({ bot, message, args }) => {
    const title = args.join(" ").trim();
    if (!title) return bot.sendMessage(message.chat.id, "Usage: /groupname <new group name>");
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    try {
      await bot.setChatTitle(message.chat.id, title.slice(0, 128));
      return bot.sendMessage(message.chat.id, "✅ Group title updated.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not change group title. The bot needs admin permission.\n" + error.message);
    }
  }
};
