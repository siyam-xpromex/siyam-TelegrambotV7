const axios = require("axios");
module.exports = {
  config: {
    name: "say",
    aliases: ["speak", "ট্রান্সলেট"],
    version: "2.1",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    category: "media",
    guide: "{pn} <text> | {pn} en <text> | reply + /say"
  },
  onStart: async ({ bot, message, args }) => {
    let text = message.reply_to_message?.text || message.reply_to_message?.caption || "";
    let language = "bn";
    if (!text && args[0]?.length === 2 && args.length > 1) { language = args.shift().toLowerCase(); text = args.join(" "); }
    else if (text && args[0]?.length === 2) language = args[0].toLowerCase();
    else if (!text) text = args.join(" ");
    if (!text.trim()) return bot.sendMessage(message.chat.id, "Usage: /say <text> or reply to a message with /say.");
    if (text.length > 200) return bot.sendMessage(message.chat.id, "❌ Text limit is 200 characters.");
    try {
      const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + encodeURIComponent(language) + "&q=" + encodeURIComponent(text);
      const response = await axios.get(url, { responseType: "arraybuffer", timeout: 20000, headers: { "User-Agent": "Mozilla/5.0" } });
      return bot.sendVoice(message.chat.id, Buffer.from(response.data), { caption: "🔊 Text to speech · " + language.toUpperCase() });
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Text-to-speech service is unavailable.");
    }
  }
};
