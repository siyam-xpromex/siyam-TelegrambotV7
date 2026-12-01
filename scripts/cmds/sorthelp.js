module.exports = {
  config: { name: "sorthelp", version: "1.0", author: "SIYAM", category: "system", role: 0, countDown: 2, guide: "{pn}" },
  onStart: async ({ bot, message, commands }) => {
    const groups = {};
    for (const command of new Set(commands.values())) {
      const category = String(command.config.category || "other");
      (groups[category] ||= []).push(command.config.name);
    }
    const text = Object.keys(groups).sort().map(category => "📂 " + category + "\n" + groups[category].sort().map(name => "  • " + name).join("\n")).join("\n\n");
    return bot.sendMessage(message.chat.id, "📚 COMMANDS BY CATEGORY\n━━━━━━━━━━━━━━\n" + text);
  }
};
