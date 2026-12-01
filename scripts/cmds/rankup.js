module.exports = {
  config: {
    name: "rankup",
    aliases: ["ranku"],
    version: "4.0.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "rank",
    role: 0,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message, threadsData }) => {
    const row = await threadsData.get(message.chat.id);
    const member = (row.members || []).find(item => String(item.userID) === String(message.from.id));
    const count = Number(member?.count || 0);
    const level = Math.floor(Math.sqrt(count / 10));
    const next = (level + 1) * (level + 1) * 10;
    return bot.sendMessage(message.chat.id, "🏆 RANK UP STATUS\n━━━━━━━━━━━━━━\nMessages: " + count + "\nCurrent level: " + level + "\nNext level: " + next + " messages\nProgress: " + Math.min(100, Math.floor(count / next * 100)) + "%");
  }
};
