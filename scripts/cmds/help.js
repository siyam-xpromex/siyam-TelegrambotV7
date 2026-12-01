/**
 * Command: help
 * Author: SIYAM HASAN (project attribution)
 */
module.exports = {
  config: { name: "help", aliases: ["commands"], version: "1.0", author: "SIYAM HASAN", role: 0, category: "system", description: "List commands" },
  onStart: async ({ bot, message, commands, prefix }) => {
    const unique = [...new Set(commands.values())];
    const lines = unique.map(c => `• ${prefix}${c.config.name} — ${c.config.description || c.config.category || "কমান্ড"}`);
    await bot.sendMessage(message.chat.id, "📜 কমান্ড তালিকা\n\n" + lines.join("\n"));
  }
};
