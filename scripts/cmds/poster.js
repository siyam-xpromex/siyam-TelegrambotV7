const axios = require("axios");
const CRIMES = [
  "রাত ৩টায় একা একা নুডুলস রান্না করে খাওয়া!",
  "চ্যাটগ্রুপে সারাদিন শুধু 'হুম' আর 'ওহ' মেসেজ দেওয়া!",
  "সবাইকে পাম দিয়ে কাজ করিয়ে চম্পট দেওয়া!",
  "পোস্টে লাইক না দিয়ে কমেন্টে গিয়ে ফাজলামো করা!",
  "অন্যের সিঙ্গেল লাইফে আগুন লাগিয়ে নিজে কিউট সেজে থাকা!",
  "গ্রুপের সবার গোপন ক্রাশের খবর ফাঁস করে দেওয়া!",
  "ফেসবুকে ডিএসএলআর পিক দিয়ে বাস্তবে না চেনা যাওয়া!"
];
const REWARDS = [
  "৫০,০০০,০০০ টাকা ও ১ কাপ লাল চা ☕",
  "১ বস্তা আলু ও ২টা কাঁচামরিচ 🌶️",
  "১টি ফ্রিতে বিয়ের দাওয়াত 🍗",
  "১০০ টাকা মোবাইল রিচার্জ 📱",
  "১টি অরিজিনাল রসগোল্লা 🧆"
];
module.exports = {
  config: {
    name: "poster",
    aliases: ["পোস্টার", "po", "আসামি"],
    version: "2.5.0",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Generate Wanted Poster for Fun",
    longDescription: "Create a funny WANTED poster using a Telegram profile picture",
    category: "fun",
    guide: "{pn} [reply to user / leave empty]"
  },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from || message.from;
    const name = [target.first_name, target.last_name].filter(Boolean).join(" ") || "Telegram User";
    try {
      const photos = await bot.getUserProfilePhotos(target.id, { limit: 1 });
      const photo = photos.photos?.[0]?.at(-1);
      if (!photo) return bot.sendMessage(message.chat.id, "❌ Target user has no accessible Telegram profile photo.");
      const avatarUrl = await bot.getFileLink(photo.file_id);
      const posterUrl = "https://api.popcat.xyz/wanted?image=" + encodeURIComponent(avatarUrl);
      const response = await axios.get(posterUrl, { responseType: "arraybuffer", timeout: 20000 });
      const crime = CRIMES[Math.floor(Math.random() * CRIMES.length)];
      const reward = REWARDS[Math.floor(Math.random() * REWARDS.length)];
      return bot.sendPhoto(message.chat.id, Buffer.from(response.data), {
        caption: "🚨 WANTED CRIMINAL 🚨\n━━━━━━━━━━━━━━\n👤 Name: " + name +
          "\n🆔 Telegram ID: " + target.id + "\n💰 Reward: " + reward +
          "\n📝 Funny crime: " + crime + "\n\n😂 Just for fun — not a real accusation."
      });
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Poster service is unavailable. Please try again later.");
    }
  }
};
