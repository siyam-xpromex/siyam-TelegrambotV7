module.exports = {
  config: {
    name: "tid",
    version: "1.2",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    description: { en: "View the Telegram chat ID" },
    category: "box chat",
    guide: "{pn}"
  },
  onStart: async ({ message }) => message.reply(String(message.chat.id))
};
