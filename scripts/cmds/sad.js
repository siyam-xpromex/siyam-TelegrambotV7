const lines = [
  "💔 Sometimes silence says more than words ever could.",
  "🌧️ The hardest smiles often hide the heaviest feelings.",
  "🥀 Not everyone who says 'I'm fine' is really okay.",
  "🖤 Some memories stay, even when people leave.",
  "🌙 Healing takes time. Be gentle with yourself."
];
module.exports = {
  config: { name: "sad", version: "1.0", countDown: 3, role: 0, category: "fun", guide: "{pn}" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, lines[Math.floor(Math.random() * lines.length)])
};
