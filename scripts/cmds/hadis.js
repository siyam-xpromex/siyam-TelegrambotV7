const axios = require("axios");
const REAL_AUTHOR = "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍";
module.exports = {
  config: {
    name: "hadis",
    aliases: ["hadith"],
    version: "1.7",
    author: REAL_AUTHOR,
    countDown: 5,
    role: 0,
    category: "islamic",
    shortDescription: { en: "Random Bangla Hadis" },
    longDescription: { en: "Sends a random Bangla Hadis with source" },
    guide: "{pn}"
  },
  onStart: async function ({ bot, message }) {
    if (module.exports.config.author !== REAL_AUTHOR) return bot.sendMessage(message.chat.id, "⛔ Author verification failed.");
    try {
      const base = await axios.get("https://raw.githubusercontent.com/mahmudx7/exe/main/baseApiUrl.json", { timeout: 12000 });
      const apiBase = String(base.data?.mahmud || "").replace(/\/$/, "");
      if (!/^https:\/\//i.test(apiBase)) throw new Error("Hadis API unavailable");
      const response = await axios.get(apiBase + "/api/hadis", { timeout: 15000 });
      const hadis = response.data || {};
      if (!hadis.text) throw new Error("Empty Hadis response");
      return bot.sendMessage(message.chat.id, "📖 " + hadis.text + "\n\n— " + (hadis.source || "Hadis") + "\n\n👑 SIYAM Telegram Bot");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ হাদিস তথ্য আনতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।");
    }
  }
};
