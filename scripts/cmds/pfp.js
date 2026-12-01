module.exports = {
  config: {
    name: "pfp",
    aliases: ["profilepic", "profile"],
    version: "1.0",
    author: "SIYAM",
    countDown: 3,
    role: 0,
    category: "utility",
    guide: "{pn} (or reply to a user)"
  },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from || message.from;
    try {
      const photos = await bot.getUserProfilePhotos(target.id, { limit: 1 });
      const photo = photos.photos?.[0]?.at(-1);
      if (!photo) return bot.sendMessage(message.chat.id, "❌ No accessible Telegram profile photo found.");
      const url = await bot.getFileLink(photo.file_id);
      return bot.sendPhoto(message.chat.id, url, { caption: "👤 " + (target.first_name || "User") + "'s profile photo" });
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not load profile photo: " + error.message);
    }
  }
};
