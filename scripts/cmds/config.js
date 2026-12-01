module.exports = {
  config: {
    name: "config",
    version: "2.0.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "OPERATOR",
    role: 2,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message, config, commands, events }) => {
    const safe = {
      botName: config.botName,
      botUsername: config.botUsername,
      ownerUsername: config.ownerUsername,
      prefix: config.prefix,
      adminCount: (config.adminIds || []).length,
      whitelistEnabled: Boolean(config.whitelist?.enabled),
      adminOnly: Boolean(config.adminOnly?.enabled),
      eventLogConfigured: Boolean(config.eventLogChatId),
      welcomeEnabled: Boolean(config.settings?.welcomeMessage),
      leaveEnabled: Boolean(config.settings?.sendLeaveMessage),
      commands: new Set(commands.values()).size,
      events: events.length
    };
    return bot.sendMessage(message.chat.id, "⚙️ BOT CONFIGURATION\n━━━━━━━━━━━━━━\n" +
      Object.entries(safe).map(([key,value]) => key + ": " + value).join("\n") +
      "\n━━━━━━━━━━━━━━\nToken and private credentials are intentionally hidden.");
  }
};
