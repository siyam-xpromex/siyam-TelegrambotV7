module.exports = {
  config: { name: "upinfo", version: "1.0", countDown: 3, role: 1, category: "info", guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    const seconds = Math.floor(process.uptime());
    const memory = process.memoryUsage();
    const fmt = n => (n / 1024 / 1024).toFixed(1) + " MB";
    return bot.sendMessage(message.chat.id, "📊 SYSTEM STATUS\n━━━━━━━━━━━━━━\nUptime: " +
      Math.floor(seconds/86400) + "d " + Math.floor(seconds%86400/3600) + "h " +
      Math.floor(seconds%3600/60) + "m " + seconds%60 + "s\nMemory: " + fmt(memory.rss) +
      "\nHeap: " + fmt(memory.heapUsed) + " / " + fmt(memory.heapTotal) +
      "\nNode.js: " + process.version);
  }
};
