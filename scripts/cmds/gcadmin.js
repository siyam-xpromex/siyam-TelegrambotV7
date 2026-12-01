module.exports = {
  config: {
    name: "gcadmin",
    aliases: ["groupadmin", "admingc", "admingroup", "gcadminlist", "gcremove"],
    version: "2.0",
    author: "𝐒𝐈𝐘𝐀𝐌",
    category: "box chat",
    role: 1,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message, args, commandName }) => {
    if (String(commandName || "").toLowerCase() === "gcremove") {
      const target = message.reply_to_message?.from?.id || (/^\\d+$/.test(args[0] || "") ? Number(args[0]) : null);
      if (!target) return bot.sendMessage(message.chat.id, "Reply to an administrator or provide their numeric Telegram user ID.");
      try {
        await bot.promoteChatMember(message.chat.id, target, {
          can_manage_chat: false, can_delete_messages: false, can_manage_video_chats: false,
          can_restrict_members: false, can_promote_members: false, can_change_info: false,
          can_invite_users: false, can_post_messages: false, can_edit_messages: false,
          can_pin_messages: false, can_manage_topics: false
        });
        return bot.sendMessage(message.chat.id, "✅ Administrator privileges removed from " + target + ".");
      } catch (error) {
        return bot.sendMessage(message.chat.id, "❌ Could not remove admin privileges. The bot needs permission to promote members.\\n" + error.message);
      }
    }
    try {
      const admins = await bot.getChatAdministrators(message.chat.id);
      const lines = admins.map((item, i) => {
        const u = item.user;
        const name = [u.first_name, u.last_name].filter(Boolean).join(" ");
        return (i + 1) + ". " + name + (u.username ? " (@" + u.username + ")" : "") + " — " + item.status;
      });
      return bot.sendMessage(message.chat.id, "👑 GROUP ADMINS\n━━━━━━━━━━━━━━\n" + lines.join("\n"));
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not fetch administrators: " + error.message);
    }
  }
};
