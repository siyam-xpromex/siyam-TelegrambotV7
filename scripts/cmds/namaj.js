const axios = require("axios");
module.exports = {
  config: {
    name: "namaj",
    version: "14.0.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    category: "islam",
    guide: "{pn} [city]"
  },
  onStart: async ({ bot, message, args }) => {
    const city = args.join(" ").trim() || "Dhaka";
    try {
      const response = await axios.get("https://api.aladhan.com/v1/timingsByCity", {
        params: { city, country: "Bangladesh", method: 1 }, timeout: 15000
      });
      const data = response.data?.data;
      if (!data?.timings) throw new Error("Prayer timetable unavailable");
      const t = data.timings;
      return bot.sendMessage(message.chat.id, "🕌 NAMAZ TIME — " + city + "\n📅 " + (data.date?.readable || "") +
        "\n━━━━━━━━━━━━━━\nFajr: " + t.Fajr + "\nSunrise: " + t.Sunrise +
        "\nDhuhr: " + t.Dhuhr + "\nAsr: " + t.Asr + "\nMaghrib: " + t.Maghrib +
        "\nIsha: " + t.Isha + "\n━━━━━━━━━━━━━━\nSource: AlAdhan API");
    } catch {
      return bot.sendMessage(message.chat.id, "❌ Prayer times could not be loaded. Check the city name and try again.");
    }
  }
};
