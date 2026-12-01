const predictions = [
  "আজ তোমার জন্য নতুন একটি সুযোগ অপেক্ষা করছে। 🌟",
  "কাজে ধৈর্য ধরো, ফল ধীরে ধীরে আসবে। 🌱",
  "আজ অপ্রয়োজনীয় খরচ এড়িয়ে চলো। 💰",
  "কাছের কারও কাছ থেকে ভালো খবর পেতে পারো। 💌",
  "নিজের সিদ্ধান্তে আত্মবিশ্বাস রাখো, তবে ভেবে এগোও। 🧠",
  "আজ একটু বিশ্রাম নিলে মন ভালো হবে। ☀️"
];
module.exports = {
  config: { name: "vaggo", aliases: ["bhobisshot", "fate"], version: "2.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "fun", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, "🔮 TODAY'S FUN PREDICTION\n━━━━━━━━━━━━━━\n" + predictions[Math.floor(Math.random() * predictions.length)] + "\n\nJust for fun — not a real prediction.")
};
