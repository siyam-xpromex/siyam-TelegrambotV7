module.exports = {
  config: {
    name: "filteruser",
    version: "2.1",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 1,
    description: { en: "Filter tracked group members by message count" },
    category: "box chat",
    guide: "{pn} <minimum message count> | {pn} die"
  },
  onStart: async ({ bot, args, message, threadsData }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    if (String(args[0] || "").toLowerCase() === "die") {
      return bot.sendMessage(message.chat.id, "⚠️ Telegram Bot API does not expose account last-seen/deactivated status, so the legacy 'die' filter cannot be reproduced.");
    }
    const minimum = Number(args[0]);
    if (!Number.isInteger(minimum) || minimum < 0) {
      return bot.sendMessage(message.chat.id, "Usage: /filteruser <minimum message count>\nOnly users tracked by the bot can be checked; Telegram does not expose the full member list.");
    }
    const row = await threadsData.get(message.chat.id);
    const tracked = Array.isArray(row.members) ? row.members : [];
    if (!tracked.length) return bot.sendMessage(message.chat.id, "📭 No tracked members found yet.");
    const me = await bot.getMe();
    const botMember = await bot.getChatMember(message.chat.id, me.id).catch(() => null);
    if (!["administrator","creator"].includes(botMember?.status)) {
      return bot.sendMessage(message.chat.id, "❌ The bot must be a group administrator to remove members.");
    }
    const admins = await bot.getChatAdministrators(message.chat.id).catch(() => []);
    const adminIds = new Set(admins.map(item => String(item.user.id)));
    let removed = 0, skipped = 0;
    for (const member of tracked) {
      const id = String(member.userID);
      if (!id || id === String(me.id) || adminIds.has(id) || Number(member.count || 0) >= minimum) { skipped++; continue; }
      try {
        const current = await bot.getChatMember(message.chat.id, Number(id));
        if (!["member","restricted"].includes(current.status)) { skipped++; continue; }
        await bot.banChatMember(message.chat.id, Number(id));
        await bot.unbanChatMember(message.chat.id, Number(id), { only_if_banned: true });
        removed++;
        await new Promise(resolve => setTimeout(resolve, 250));
      } catch { skipped++; }
    }
    return bot.sendMessage(message.chat.id,
      "🧹 FILTER COMPLETE\n━━━━━━━━━━━━━━\nMinimum messages: " + minimum +
      "\nRemoved tracked users: " + removed +
      "\nSkipped: " + skipped +
      "\n\n⚠️ Users who have never sent a message are not tracked and cannot be enumerated by the Bot API.");
  }
};
