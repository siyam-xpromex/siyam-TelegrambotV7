module.exports = {
  config: { name: "restart", version: "1.1", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "Owner", role: 2, countDown: 5, guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    await bot.sendMessage(message.chat.id, "♻️ Restart requested by Owner. The process will exit and the hosting platform may restart it.");
    setTimeout(() => process.exit(0), 1200);
  }
};
