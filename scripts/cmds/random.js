const quotes = [
  "🌟 Believe in yourself. Small steps create big changes.",
  "💪 Your only competition is who you were yesterday.",
  "🌱 Be patient. Good things take time.",
  "✨ Stay humble, work hard, and be kind.",
  "🔥 Don't stop when you're tired; stop when you're done."
];
module.exports = {
  config: { name: "random", version: "2.1.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "media", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, quotes[Math.floor(Math.random() * quotes.length)])
};
