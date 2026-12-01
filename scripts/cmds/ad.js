const axios = require("axios");
const OWNER_NAME = "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍";
module.exports = {
  config: {
    name: "ad",
    version: "1.0",
    author: OWNER_NAME,
    countDown: 10,
    role: 0,
    shortDescription: { en: "Generate ad style image" },
    description: { en: "Creates an ad style meme image from a Telegram profile picture" },
    category: "𝗙𝗨𝗡 & 𝗚𝗔𝗠𝗘",
    guide: { en: "{p}ad | reply to a user + /ad | /ad <Telegram user ID>" }
  },
  onStart: async function ({ bot, message, args }) {
    try {
      const targetId = message.reply_to_message?.from?.id ||
        (/^\d+$/.test(args[0] || "") ? Number(args[0]) : message.from.id);
      const photos = await bot.getUserProfilePhotos(targetId, { limit: 1 });
      const photo = photos.photos?.[0]?.at(-1);
      if (!photo) return bot.sendMessage(message.chat.id, "❌ This user has no accessible Telegram profile photo.");
      const avatarUrl = await bot.getFileLink(photo.file_id);
      const apiUrl = "https://api.popcat.xyz/v2/ad?image=" + encodeURIComponent(avatarUrl);
      const response = await axios.get(apiUrl, { responseType: "arraybuffer", timeout: 20000 });
      return bot.sendPhoto(message.chat.id, Buffer.from(response.data), {
        caption: "📢 কিরে! 😁 তোর Ad দিয়ে ভাইরাল করে দিলাম 🐸"
      });
    } catch (error) {
      console.error("[AD_COMMAND]", error.message);
      return bot.sendMessage(message.chat.id, "❌ Failed to generate ad image. The image service may be unavailable.");
    }
  }
};
