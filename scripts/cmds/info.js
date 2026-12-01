module.exports = {
  config: {
    name: "info",
    version: "4.4.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "owner",
    role: 0,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message, config, commands }) => {
    const me = await bot.getMe();
    const count = new Set(commands.values()).size;
    const owner = config.ownerUsername && !config.ownerUsername.includes("এখানে") ? "@" + config.ownerUsername.replace(/^@/, "") : "Not configured";
    return bot.sendMessage(message.chat.id, "🤖 BOT INFORMATION\n━━━━━━━━━━━━━━\nName: " + (config.botName || me.first_name) +
      "\nUsername: @" + me.username + "\nOwner: " + owner +
      "\nCommands: " + count + "\nPlatform: Telegram Bot API\nRuntime: Node.js " + process.version);
  }
};
