module.exports = {
  config: {
    name: "refresh",
    version: "1.2",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 60,
    role: 0,
    description: { en: "Refresh Telegram chat or user information" },
    category: "box chat",
    guide: "{pn} [group | user] | {pn} group <chat ID> | {pn} user <user ID>"
  },
  onStart: async ({ bot, message, args, threadsData, usersData }) => {
    const type = String(args[0] || "group").toLowerCase();
    if (type === "group" || type === "thread") {
      const chatId = args[1] || message.chat.id;
      try {
        const [chat, count, admins] = await Promise.all([
          bot.getChat(chatId),
          bot.getChatMemberCount(chatId),
          bot.getChatAdministrators(chatId)
        ]);
        await threadsData.set(chat.id, {
          threadName: chat.title || chat.first_name || "",
          type: chat.type,
          memberCount: count,
          adminIDs: admins.map(x => String(x.user.id)),
          refreshedAt: Date.now()
        }, "data.telegram");
        return bot.sendMessage(message.chat.id, "✅ Telegram chat information refreshed.\nName: " + (chat.title || chat.first_name || "Private chat") + "\nMembers: " + count);
      } catch (error) {
        return bot.sendMessage(message.chat.id, "❌ Could not refresh this chat. The bot must have access to it.");
      }
    }
    if (type === "user") {
      const target = message.reply_to_message?.from?.id || args[1] || message.from.id;
      try {
        const chat = await bot.getChat(target);
        await usersData.set(target, {
          id: String(target),
          name: [chat.first_name, chat.last_name].filter(Boolean).join(" "),
          username: chat.username || "",
          refreshedAt: Date.now()
        });
        return bot.sendMessage(message.chat.id, "✅ User information refreshed.\nName: " + (chat.first_name || "User") + "\nID: " + target + "\nUsername: " + (chat.username ? "@" + chat.username : "Not set"));
      } catch (error) {
        return bot.sendMessage(message.chat.id, "❌ Telegram does not expose this user's profile to the bot. They may need to start the bot first.");
      }
    }
    return bot.sendMessage(message.chat.id, "Usage: /refresh group | /refresh user");
  }
};
