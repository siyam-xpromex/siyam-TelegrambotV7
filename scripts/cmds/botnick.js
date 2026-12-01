const LOCKED_AUTHOR = "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍";

module.exports = {
  config: {
    name: "botnick",
    aliases: ["sn"],
    version: "2.0",
    author: LOCKED_AUTHOR,
    countDown: 5,
    role: 2,
    shortDescription: { en: "Premium nickname changer" },
    longDescription: { en: "Change the Telegram bot display name" },
    category: "owner",
    guide: { en: "{pn} <new nickname>" },
    envConfig: { delayPerGroup: 250 }
  },

  langs: {
    en: {
      missingNickname: "╔💎𝗡𝗜𝗖𝗞𝗡𝗔𝗠𝗘 𝗘𝗥𝗥𝗢𝗥💎╗\n┃ ⚠️ নতুন নিকনেম লিখুন\n┃ 📝 উদাহরণ ➤ /botnick SIYAM BOT\n╚═════════════════╝",
      changingNickname: "╔🚀𝗡𝗜𝗖𝗞𝗡𝗔𝗠𝗘 𝗨𝗣𝗗𝗔𝗧𝗘🚀╗\n┃ 🔄 Telegram bot-এর নাম পরিবর্তন হচ্ছে\n┃ 🤖 নতুন নাম ➤ %1\n╚═════════════════╝",
      successMessage: "╔👑𝗡𝗜𝗖𝗞𝗡𝗔𝗠𝗘 𝗦𝗨𝗖𝗖𝗘𝗦𝗦👑╗\n┃ ✅ Telegram bot-এর নাম পরিবর্তন হয়েছে\n┃ 💎 নতুন নাম ➤ %1\n╚═════════════════╝",
      partialSuccessMessage: "╔⚠️𝗡𝗔𝗠𝗘 𝗨𝗣𝗗𝗔𝗧𝗘 𝗙𝗔𝗜𝗟𝗘𝗗⚠️╗\n┃ ❌ Telegram নাম পরিবর্তন করা যায়নি\n┃ কারণ ➤ %2\n╚═════════════════╝",
      authorError: "╔🔒𝗔𝗨𝗧𝗛𝗢𝗥 𝗟𝗢𝗖𝗞🔒╗\n┃ ⛔ Author metadata mismatch\n╚═════════════════╝"
    }
  },

  onStart: async function ({ bot, args, message }) {
    if (module.exports.config.author !== LOCKED_AUTHOR) {
      return message.reply(module.exports.langs.en.authorError);
    }
    const newNickname = args.join(" ").trim();
    if (!newNickname) return message.reply(module.exports.langs.en.missingNickname);
    await message.reply(module.exports.langs.en.changingNickname.replace("%1", newNickname));
    try {
      await bot.setMyName(newNickname.slice(0, 64));
      return message.reply(module.exports.langs.en.successMessage.replace("%1", newNickname));
    } catch (error) {
      return message.reply(module.exports.langs.en.partialSuccessMessage
        .replace("%2", error.message || "BotFather API error"));
    }
  }
};
