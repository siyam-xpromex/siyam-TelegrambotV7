const { uploadToCatbox } = require("../../bot/fileUpload");
module.exports = {
  config: {
    name: "catbox",
    aliases: ["upload"],
    version: "1.0.0",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 10,
    role: 0,
    category: "tools",
    shortDescription: "Upload replied media to Catbox",
    guide: "{pn} (reply to a media file)"
  },
  onStart: async ({ bot, message }) => {
    await bot.sendMessage(message.chat.id, "⚠️ Catbox links are public. Do not upload private or sensitive files.");
    try {
      const url = await uploadToCatbox(bot, message);
      return bot.sendMessage(message.chat.id, "✅ Upload complete:\n" + url);
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Upload failed: " + error.message);
    }
  }
};
