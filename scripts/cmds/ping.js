/**
 * Command: ping
 * Author: SIYAM HASAN (project attribution)
 */
module.exports = {
  config: { name: "ping", aliases: [], version: "1.0", author: "SIYAM HASAN", role: 0, category: "system", description: "Check bot response" },
  onStart: async ({ bot, message }) => bot.sendMessage(message.chat.id, "🏓 Pong! বট সচল আছে।")
};
