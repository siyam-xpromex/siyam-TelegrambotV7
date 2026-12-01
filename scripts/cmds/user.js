module.exports = {
  config: { name: "user", version: "1.1", countDown: 3, role: 0, category: "user", guide: "{pn} (reply to a user)" },
  onStart: async ({ bot, message }) => {
    const user = message.reply_to_message?.from || message.from;
    let status = "Unknown";
    if (["group","supergroup"].includes(message.chat.type)) {
      const member = await bot.getChatMember(message.chat.id, user.id).catch(() => null);
      status = member?.status || "Unknown";
    }
    return bot.sendMessage(message.chat.id, "👤 USER INFORMATION\n━━━━━━━━━━━━━━\nName: " +
      [user.first_name,user.last_name].filter(Boolean).join(" ") +
      "\nID: " + user.id + "\nUsername: " + (user.username ? "@" + user.username : "Not set") +
      "\nBot account: " + (user.is_bot ? "Yes" : "No") + "\nGroup status: " + status);
  }
};
