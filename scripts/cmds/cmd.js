module.exports = {
  config: { name: "cmd", version: "1.0", author: "SIYAM", category: "system", role: 0, countDown: 2, guide: "{pn} <command>" },
  onStart: async ({ bot, message, args, commands }) => {
    const name = String(args[0] || "").toLowerCase();
    if (!name) return bot.sendMessage(message.chat.id, "Usage: /cmd <command name>");
    const command = commands.get(name) || [...new Set(commands.values())].find(item => (item.config.aliases || []).some(alias => String(alias).toLowerCase() === name));
    if (!command) return bot.sendMessage(message.chat.id, "❌ Command not found.");
    const c = command.config;
    const guide = typeof c.guide === "string" ? c.guide.replace(/\{pn\}/g, "/" + c.name) : (c.guide?.en || c.guide?.bn || "/" + c.name);
    return bot.sendMessage(message.chat.id, "🧩 COMMAND INFO\n━━━━━━━━━━━━━━\nName: " + c.name + "\nAliases: " + (c.aliases || []).join(", ") + "\nVersion: " + (c.version || "1.0") + "\nAuthor: " + (c.author || "Unknown") + "\nCategory: " + (c.category || "Other") + "\nUsage: " + guide);
  }
};
