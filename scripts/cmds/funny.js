const jokes = [
  "😂 Teacher: Why are you late? Student: The sign said 'School Ahead, Go Slow'.",
  "🤣 My bed and I are perfect for each other, but my alarm keeps trying to break us up.",
  "😅 I told my computer I needed a break. It said: No problem, I'll go to sleep.",
  "🤭 I am on a seafood diet. I see food and I eat it."
];
module.exports = {
  config: { name: "funny", version: "2.0.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "media", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, jokes[Math.floor(Math.random() * jokes.length)])
};
