module.exports = {
  config: { name: "up2", aliases: ["upt2"], version: "1.7", author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "general", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    const total = Math.floor(process.uptime());
    const days = Math.floor(total / 86400), hours = Math.floor(total % 86400 / 3600), minutes = Math.floor(total % 3600 / 60), seconds = total % 60;
    return bot.sendMessage(message.chat.id, "⏱️ BOT UPTIME\n" + days + "d " + hours + "h " + minutes + "m " + seconds + "s");
  }
};
