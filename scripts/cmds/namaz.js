const axios = require("axios");
module.exports = {
  config: { name: "namaz", aliases: ["prayer", "salah", "নামাজ"], version: "1.7", author: "MahMUD", category: "Islamic", role: 0, countDown: 5, guide: "{pn} [city]" },
  onStart: async ({ bot, message, args }) => {
    const city = args.join(" ").trim() || "Dhaka";
    try {
      const response = await axios.get("https://api.aladhan.com/v1/timingsByCity", {
        params: { city, country: "Bangladesh", method: 1 }, timeout: 15000
      });
      const data = response.data?.data;
      if (!data?.timings) throw new Error("Prayer timetable unavailable");
      const t = data.timings;
      const date = data.date?.readable || "";
      return bot.sendMessage(message.chat.id,
        "🕌 PRAYER TIMES — " + city + "\n📅 " + date + "\n━━━━━━━━━━━━━━\n" +
        "Fajr: " + t.Fajr + "\nSunrise: " + t.Sunrise + "\nDhuhr: " + t.Dhuhr +
        "\nAsr: " + t.Asr + "\nMaghrib: " + t.Maghrib + "\nIsha: " + t.Isha +
        "\n━━━━━━━━━━━━━━\nSource: AlAdhan API");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Prayer times could not be loaded. Check the city name and try again.");
    }
  }
};
