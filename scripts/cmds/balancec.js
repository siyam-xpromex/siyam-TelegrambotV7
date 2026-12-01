module.exports = {
  config: { name: "balancec", aliases: ["bal", "wallet", "mybalance", "wcard"], version: "2.1.0", category: "economy", role: 0, countDown: 3, guide: "{pn} | {pn} daily" },
  onStart: async ({ bot, message, args, usersData }) => {
    const id = message.from.id;
    const row = await usersData.get(id);
    row.data ||= {};
    row.data.economy ||= { balance: 0, lastDaily: 0 };
    if (String(args[0] || "").toLowerCase() === "daily") {
      const now = Date.now();
      const cooldown = 24 * 60 * 60 * 1000;
      const remaining = cooldown - (now - Number(row.data.economy.lastDaily || 0));
      if (remaining > 0) return bot.sendMessage(message.chat.id, "⏳ Daily reward is available in " + Math.ceil(remaining/3600000) + " hour(s).");
      row.data.economy.balance = Number(row.data.economy.balance || 0) + 100;
      row.data.economy.lastDaily = now;
      await usersData.set(id, row.data, "data");
      return bot.sendMessage(message.chat.id, "🎁 DAILY REWARD\n+100 coins\nNew balance: " + row.data.economy.balance);
    }
    return bot.sendMessage(message.chat.id, "💰 WALLET\n━━━━━━━━━━━━━━\nUser: " + (message.from.first_name || "User") + "\nBalance: " + Number(row.data.economy.balance || 0) + " coins\n\nUse /balancec daily to claim 100 coins every 24 hours.");
  }
};
