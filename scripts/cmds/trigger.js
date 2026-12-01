const axios = require("axios");
module.exports = {
  config: {
    name: "trigger",
    version: "1.2",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Trigger GIF",
    longDescription: "Generate a triggered GIF from a Telegram profile picture",
    category: "fun",
    guide: { en: "{pn} [reply to a user | empty]" }
  },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from || message.from;
    try {
      const photos = await bot.getUserProfilePhotos(target.id, { limit: 1 });
      const photo = photos.photos?.[0]?.at(-1);
      if (!photo) return bot.sendMessage(message.chat.id, "❌ Target user has no accessible Telegram profile photo.");
      const avatar = await bot.getFileLink(photo.file_id);
      const url = "https://api.popcat.xyz/triggered?image=" + encodeURIComponent(avatar);
      const response = await axios.get(url, { responseType: "arraybuffer", timeout: 25000 });
      return bot.sendAnimation(message.chat.id, Buffer.from(response.data), {
        caption: "💢 𝗧𝗥𝗜𝗚𝗚𝗘𝗥𝗘𝗗 𝗘𝗙𝗙𝗘𝗖𝗧\n✨ GIF generated successfully!\n👑 OWNER: 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍"
      });
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ GIF generation failed. The image service may be unavailable.");
    }
  }
};
