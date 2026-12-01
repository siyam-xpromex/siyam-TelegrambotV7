module.exports = {
  config: { name: "uid", aliases: ["uid2", "ইউআইডি", "useid"], version: "6.0", category: "user", role: 0, countDown: 2, guide: "{pn} (or reply to a user)" },
  onStart: async ({ bot, message }) => {
    const user = message.reply_to_message?.from || message.from;
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
    return bot.sendMessage(message.chat.id, "👤 USER ID\n━━━━━━━━━━━━━━\nName: " + name + "\nTelegram ID: " + user.id + "\nUsername: " + (user.username ? "@" + user.username : "Not set"));
  }
};
