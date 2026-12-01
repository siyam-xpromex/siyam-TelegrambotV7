const reminders = [
  "🕌 Be truthful, even when it is difficult. Good character is part of faith.",
  "🤲 Make time for prayer, gratitude and kindness every day.",
  "🌙 Patience and sincere effort are never wasted.",
  "💚 Speak gently, forgive when you can, and help those in need.",
  "📖 Keep learning, reflect on what you learn, and put good into practice."
];
module.exports = {
  config: { name: "islamic", version: "2.0.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "media", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, reminders[Math.floor(Math.random() * reminders.length)])
};
