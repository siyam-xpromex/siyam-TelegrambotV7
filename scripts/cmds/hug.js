module.exports = {
  config: {
    name: "hug",
    version: "3.1.1",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    category: "canvas",
    role: 0,
    countDown: 5,
    guide: "{pn} [reply to a user]"
  },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from;
    const sender = [message.from.first_name, message.from.last_name].filter(Boolean).join(" ");
    const recipient = target ? [target.first_name, target.last_name].filter(Boolean).join(" ") : "everyone";
    return bot.sendMessage(message.chat.id, "🫂 VIRTUAL HUG\n━━━━━━━━━━━━━━\n" + sender + " sends a warm hug to " + recipient + "! 🤗\n💛 Stay kind and take care.");
  }
};
