module.exports = {
  config: {
    name: "groupinfo",
    aliases: ["boxinfo"],
    version: "1.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "box chat",
    role: 0,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message }) => {
    try {
      const [chat, members, admins] = await Promise.all([
        bot.getChat(message.chat.id),
        bot.getChatMemberCount(message.chat.id),
        bot.getChatAdministrators(message.chat.id)
      ]);
      return bot.sendMessage(message.chat.id,
        "📦 GROUP INFORMATION\n━━━━━━━━━━━━━━\nName: " + (chat.title || "Private chat") +
        "\nChat ID: " + chat.id + "\nType: " + chat.type +
        "\nMembers: " + members + "\nAdmins: " + admins.length +
        "\nDescription: " + (chat.description || "Not set"));
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Group information unavailable: " + error.message);
    }
  }
};
