const axios = require("axios");
module.exports = {
  config: { name: "groupimage", version: "1.1.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "box", role: 1, countDown: 5, guide: "{pn} (reply to a photo)" },
  onStart: async ({ bot, message }) => {
    const source = message.reply_to_message?.photo || message.photo;
    if (!source?.length) return bot.sendMessage(message.chat.id, "Reply to a photo with /groupimage to set it as the group photo.");
    try {
      const fileId = source[source.length - 1].file_id;
      const url = await bot.getFileLink(fileId);
      const response = await axios.get(url, { responseType: "arraybuffer", timeout: 20000 });
      await bot.setChatPhoto(message.chat.id, Buffer.from(response.data));
      return bot.sendMessage(message.chat.id, "✅ Group photo updated.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not update group photo. The bot needs admin permission.\n" + error.message);
    }
  }
};
