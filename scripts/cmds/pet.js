const replies = [
  "🐾 Your pet sends you a tiny paw of love!",
  "🐶 Woof! Your virtual pet is happy to see you.",
  "🐱 Meow! Don't forget to take a break.",
  "🦜 Chirp chirp! Have a wonderful day."
];
module.exports = {
  config: {
    name: "pet",
    version: "1.1",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "fun",
    role: 0,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, replies[Math.floor(Math.random() * replies.length)])
};
