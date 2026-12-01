const startedAt = Date.now();
module.exports = {
  config: {
    name: "up",
    aliases: ["upall", "uptime", "u2"],
    version: "12.0",
    author: "SIYAM",
    countDown: 5,
    role: 0,
    category: "system",
    shortDescription: "Show Telegram bot uptime and system status",
    guide: "{pn}"
  },
  onStart: async ({ bot, message, commands }) => {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    const me = await bot.getMe();
    const mem = process.memoryUsage();
    const commandCount = new Set(commands.values()).size;
    return bot.sendMessage(message.chat.id,
      "⚡ BOT STATUS\n━━━━━━━━━━━━━━\n🤖 Bot: @" + (me.username || "unknown") +
      "\n🟢 Status: Online\n⏱️ Uptime: " + days + "d " + hours + "h " + minutes + "m " + secs + "s" +
      "\n🧩 Commands loaded: " + commandCount +
      "\n💾 RAM: " + (mem.rss / 1024 / 1024).toFixed(1) + " MB" +
      "\n🟩 Node.js: " + process.version);
  }
};
