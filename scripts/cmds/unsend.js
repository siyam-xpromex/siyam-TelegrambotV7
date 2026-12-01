module.exports = {
  config: {
    name: "unsend",
    aliases: ["u", "uns", "r"],
    version: "1.6",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    description: { en: "Unsend bot message" },
    category: "box chat"
  },
  onStart: async function ({ message, event, bot }) {
    const replied = event.messageReply;
    if (!replied || String(replied.senderID) !== String(bot.__identity?.id || "")) {
      return message.reply("⚠️ 𝗠𝗜𝗦𝗦𝗜𝗡𝗚 𝗥𝗘𝗣𝗟𝗬\n───────────────\n» ❌ বটের পাঠানো মেসেজে রিপ্লাই দিন।\n───────────────\n» 👑 𝗕𝗢𝗧 𝗢𝗪𝗡𝗘𝗥 : 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍");
    }
    try {
      await bot.deleteMessage(message.chat.id, replied.message_id);
    } catch (error) {
      return message.reply("❌ মেসেজটি মুছতে পারিনি। Telegram-এর সময়সীমা বা permission সীমাবদ্ধতা থাকতে পারে।");
    }
  }
};
