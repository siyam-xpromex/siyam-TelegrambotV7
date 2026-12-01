const wishes = [
  "🌸 May your day be filled with peace, progress and happiness.",
  "✨ Keep believing in yourself. Better days are built one step at a time.",
  "💫 May your hard work bring you success and your heart stay peaceful.",
  "🌷 Wishing you good health, kind people and beautiful moments."
];
module.exports = {
  config: {
    name: "wish",
    version: "3.0.0",
    author: "SIYAM HASAN",
    role: 0,
    category: "fun",
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, wishes[Math.floor(Math.random() * wishes.length)])
};
