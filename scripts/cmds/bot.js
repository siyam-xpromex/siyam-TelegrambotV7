module.exports = {
  config: { name: "bot", version: "1.0", countDown: 3, role: 0, category: "info", guide: "{pn}" },
  onStart: async ({ bot, message, commands, events }) => {
    const me = await bot.getMe();
    const uptime = Math.floor(process.uptime());
    const h = Math.floor(uptime / 3600), m = Math.floor(uptime % 3600 / 60), sec = uptime % 60;
    return bot.sendMessage(message.chat.id, "🤖 TELEGRAM BOT INFO\n━━━━━━━━━━━━━━\nName: " + (me.first_name || "Bot") +
      "\nUsername: @" + me.username + "\nBot ID: " + me.id +
      "\nCommands: " + new Set(commands.values()).size + "\nEvents: " + events.length +
      "\nUptime: " + h + "h " + m + "m " + sec + "s");
  }
};
