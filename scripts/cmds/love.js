module.exports = {
  config: {
    name: "love",
    version: "2.0.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    category: "media",
    guide: "{pn} [reply to a user]"
  },
  onStart: async ({ bot, message }) => {
    const other = message.reply_to_message?.from;
    const first = [message.from.first_name, message.from.last_name].filter(Boolean).join(" ");
    const second = other ? [other.first_name, other.last_name].filter(Boolean).join(" ") : "Your future partner";
    const score = Math.floor(Math.random() * 101);
    const hearts = "❤️".repeat(Math.max(1, Math.round(score / 10)));
    return bot.sendMessage(message.chat.id, "💞 LOVE METER 💞\n━━━━━━━━━━━━━━\n" + first + " + " + second + "\n\n" + hearts + "\nCompatibility: " + score + "%\n\n✨ Just for fun — not a real compatibility test.");
  }
};
