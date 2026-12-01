module.exports = {
  config: {
    name: "count",
    version: "1.3",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    description: { en: "View message counts recorded since the bot started tracking this chat" },
    category: "box chat",
    guide: "{pn} | {pn} all"
  },
  onStart: async function ({ bot, message, threadsData }) {
    if (message.chat.type === "private") return bot.sendMessage(message.chat.id, "This command is for groups.");
    const row = await threadsData.get(message.chat.id);
    const members = Array.isArray(row.members) ? row.members.slice() : [];
    if (!members.length) return bot.sendMessage(message.chat.id, "📭 No message counts recorded yet. Counts begin when tracking is enabled.");
    members.sort((a,b) => Number(b.count || 0) - Number(a.count || 0));
    const all = members.slice(0, 30).map((m,i) => (i+1) + ". " + (m.name || m.userID) + ": " + (m.count || 0)).join("\n");
    const own = members.find(m => String(m.userID) === String(message.from.id));
    if (message.text?.split(/\s+/)[1]?.toLowerCase() === "all") {
      return bot.sendMessage(message.chat.id, "📊 GROUP MESSAGE COUNTS\n━━━━━━━━━━━━━━\n" + all);
    }
    return bot.sendMessage(message.chat.id, "📊 YOUR MESSAGE COUNT\n" + (own?.count || 0) + "\n\nUse /count all to view the top 30 recorded members.");
  },
  onChat: async ({ bot, config, threadsData, event }) => {
    if (!event.chat || !["group","supergroup"].includes(event.chat.type) || !event.from) return;
    const row = await threadsData.get(event.chat.id);
    row.members = Array.isArray(row.members) ? row.members : [];
    let member = row.members.find(item => String(item.userID) === String(event.from.id));
    if (!member) {
      member = { userID: String(event.from.id), name: [event.from.first_name,event.from.last_name].filter(Boolean).join(" "), count: 0, inGroup: true };
      row.members.push(member);
    }
    const oldLevel = Math.floor(Math.sqrt(Number(member.count || 0) / 10));
    member.count = Number(member.count || 0) + 1;
    const newLevel = Math.floor(Math.sqrt(member.count / 10));
    await threadsData.set(event.chat.id, row.members, "members");
    if (newLevel > oldLevel) {
      const template = config.rankupMessages?.[String(event.chat.id)] || "🎉 {userName} reached Level {level}!";
      const text = template.replace(/\\{userName\\}/g, member.name || String(event.from.id))
        .replace(/\\{level\\}/g, String(newLevel)).replace(/\\{oldLevel\\}/g, String(oldLevel));
      await bot.sendMessage(event.chat.id, text).catch(() => null);
    }
  }
};
