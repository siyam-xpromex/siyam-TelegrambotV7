module.exports = {
  config: {
    name: "time",
    version: "11.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    category: "fun",
    guide: "{pn}"
  },
  onStart: async function ({ bot, message }) {
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", dateStyle: "full" }).format(now);
    const time = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now);
    return bot.sendMessage(message.chat.id, "🕒 BANGLADESH TIME\n━━━━━━━━━━━━━━\n📅 " + date + "\n⏰ " + time + "\n🌏 Time zone: Asia/Dhaka");
  }
};
