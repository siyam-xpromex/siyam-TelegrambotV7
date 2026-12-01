/**
 * Command: start
 * Author: SIYAM HASAN (project attribution)
 */
module.exports = {
  config: { name: "start", aliases: [], version: "1.0", author: "SIYAM HASAN", role: 0, category: "system", description: "Bot start message" },
  onStart: async ({ bot, message, config }) => bot.sendMessage(message.chat.id,
    "👋 স্বাগতম! বট চালু আছে।\n\n/help দিয়ে কমান্ড তালিকা দেখুন।" +
    (config.contactUsername && !config.contactUsername.includes("এখানে") ? "\nযোগাযোগ: @" + config.contactUsername.replace(/^@/, "") : ""))
};
