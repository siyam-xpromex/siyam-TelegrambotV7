const axios = require("axios");
const LOCKED_AUTHOR = "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍";
module.exports = {
  config: {
    name: "translate",
    aliases: ["trans", "tr", "অনুবাদ"],
    version: "3.0.0",
    author: LOCKED_AUTHOR,
    countDown: 2,
    role: 0,
    shortDescription: "Translate text to Bengali or any language",
    longDescription: "Translate typed text or a replied message into Bengali or a specified language",
    category: "utility",
    guide: "{pn} <text> | {pn} en <text> | reply + {pn} [language]"
  },
  onStart: async function ({ bot, message, args }) {
    let text = message.reply_to_message?.text || message.reply_to_message?.caption || "";
    let targetLang = "bn";
    if (!text && args[0]?.length === 2 && args.length > 1) {
      targetLang = args.shift().toLowerCase();
      text = args.join(" ");
    } else if (text && args[0]?.length === 2) targetLang = args[0].toLowerCase();
    else if (!text) text = args.join(" ");
    if (!text.trim()) return bot.sendMessage(message.chat.id, "Usage: /translate <text> | /translate en <text>\nYou can also reply to a message with /translate.");
    try {
      const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + encodeURIComponent(targetLang) + "&dt=t&q=" + encodeURIComponent(text);
      const response = await axios.get(url, { timeout: 15000 });
      const translated = (response.data?.[0] || []).map(item => item[0] || "").join("");
      const detected = String(response.data?.[2] || "auto").toUpperCase();
      if (!translated) throw new Error("Empty translation response");
      return bot.sendMessage(message.chat.id, "🌐 GOOGLE TRANSLATE\n━━━━━━━━━━━━━━\nFrom: " + detected + " ➜ " + targetLang.toUpperCase() + "\n\n📝 " + translated);
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Translation failed. Please try again later.");
    }
  }
};
