module.exports = {
  config: {
    name: "userinfo",
    version: "1.1.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "info",
    role: 0,
    countDown: 3,
    guide: "{pn} (or reply to a user)"
  },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from || message.from;
    let member = null;
    try { member = await bot.getChatMember(message.chat.id, target.id); } catch {}
    const status = member?.status || "unknown";
    const name = [target.first_name, target.last_name].filter(Boolean).join(" ");
    return bot.sendMessage(message.chat.id,
      "👤 TELEGRAM USER INFO\n━━━━━━━━━━━━━━\nName: " + name +
      "\nUser ID: " + target.id +
      "\nUsername: " + (target.username ? "@" + target.username : "Not set") +
      "\nBot: " + (target.is_bot ? "Yes" : "No") +
      "\nGroup status: " + status);
  }
};
