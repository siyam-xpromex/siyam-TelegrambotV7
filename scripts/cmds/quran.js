const axios = require("axios");
module.exports = {
  config: { name: "quran", version: "3.6", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "islam", role: 0, countDown: 5, guide: "{pn} [surah:ayah]" },
  onStart: async ({ bot, message, args }) => {
    try {
      const reference = args[0] && /^\d{1,3}:\d{1,3}$/.test(args[0]) ? args[0] : "random";
      const url = reference === "random"
        ? "https://api.alquran.cloud/v1/ayah/random/editions/quran-uthmani,en.asad"
        : "https://api.alquran.cloud/v1/ayah/" + reference + "/editions/quran-uthmani,en.asad";
      const response = await axios.get(url, { timeout: 15000 });
      const rows = Array.isArray(response.data?.data) ? response.data.data : [response.data?.data];
      const arabic = rows[0]?.text;
      const english = rows[1]?.text;
      if (!arabic) throw new Error("Ayah unavailable");
      const ref = rows[0]?.surah?.englishName + " " + rows[0]?.numberInSurah;
      return bot.sendMessage(message.chat.id, "📖 HOLY QURAN\n" + ref + "\n━━━━━━━━━━━━━━\n" + arabic + "\n\n" + (english || "") + "\n━━━━━━━━━━━━━━\nSource: AlQuran Cloud");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Quran verse could not be loaded. Use /quran or /quran 2:255");
    }
  }
};
