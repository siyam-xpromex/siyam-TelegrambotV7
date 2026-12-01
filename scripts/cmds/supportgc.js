module.exports = {
  config: { name: "supportgc", aliases: ["supportbox"], version: "3.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "support", role: 0, countDown: 5, guide: "{pn}" },
  onStart: async ({ bot, message }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "Add the bot to your support group and run this command there.");
    try {
      const invite = await bot.createChatInviteLink(message.chat.id, { name: "Support invite" });
      return bot.sendMessage(message.chat.id, "🔗 GROUP INVITE LINK\n" + invite.invite_link);
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ The bot needs administrator permission to create an invite link.\n" + error.message);
    }
  }
};
