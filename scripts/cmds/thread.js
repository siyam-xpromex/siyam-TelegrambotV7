module.exports = {
  config: { name: "thread", version: "1.5", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "owner", role: 0, countDown: 3, guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    try {
      const [chat, count, admins] = await Promise.all([
        bot.getChat(message.chat.id),
        bot.getChatMemberCount(message.chat.id),
        bot.getChatAdministrators(message.chat.id)
      ]);
      return bot.sendMessage(message.chat.id, "📦 CHAT DETAILS\n━━━━━━━━━━━━━━\nTitle: " + (chat.title || chat.first_name || "Private chat") +
        "\nID: " + chat.id + "\nType: " + chat.type + "\nMembers: " + count +
        "\nAdministrators: " + admins.length + "\nInvite link: " + (chat.invite_link || "Not available"));
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Chat details unavailable: " + error.message);
    }
  }
};
