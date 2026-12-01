module.exports = {
  config: { name: "rank", aliases: ["রেংক", "লেবেল"], version: "3.5", category: "user", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message, threadsData }) => {
    const row = await threadsData.get(message.chat.id);
    const members = Array.isArray(row.members) ? row.members.slice() : [];
    members.sort((a,b) => Number(b.count || 0) - Number(a.count || 0));
    const index = members.findIndex(item => String(item.userID) === String(message.from.id));
    const user = members[index];
    if (!user) return bot.sendMessage(message.chat.id, "📊 No rank data yet. Send messages to start tracking.");
    const top = members.slice(0,10).map((item,i) => (i+1) + ". " + (item.name || item.userID) + " — " + (item.count || 0)).join("\n");
    return bot.sendMessage(message.chat.id, "🏆 CHAT RANK\n━━━━━━━━━━━━━━\nYour rank: #" + (index+1) + "\nMessages: " + user.count + "\n\nTOP MEMBERS\n" + top);
  }
};
