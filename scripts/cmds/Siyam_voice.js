const { sendVideoPage } = require("../../bot/videoPager");

const videos = [
  { caption: "জীবনটা সহজ না, কিন্তু সুন্দর 😊\nকষ্ট থাকলেও হাসতে শিখো 💫\nনিজের উপর বিশ্বাস রাখো 💪", video: "https://files.catbox.moe/bs84st.mp4" },
  { caption: "সবাই পাশে থাকবে না 😌\nকিন্তু নিজে নিজেকে কখনো ছাড়ো না 💯\nনিজের ভ্যালু বুঝতে শিখো 🔥", video: "https://files.catbox.moe/hgo8gp.mp4" },
  { caption: "স্বপ্ন দেখতে ভয় পেয়ো না 💭\nআজ ছোট হলেও কাল বড় হবে 🚀\nধৈর্য ধরো, সময় আসবে ⏳🕰️", video: "https://files.catbox.moe/23zj4q.mp4" },
  { caption: "মন খারাপ হলেও চুপ থেকো না 😔\nনিজের সাথে কথা বলো 🙂\nসব ঠিক হয়ে যাবে একদিন 🌸", video: "https://files.catbox.moe/gogfic.mp4" },
  { caption: "নিজের মতো থাকো 😎\nকারো জন্য বদলাতে যেও না ❌", video: "https://files.catbox.moe/9uvit1.mp4" },
  { caption: "সময় অনেক কিছু শিখায় ⏳\nমানুষ চিনতে শেখায় 😶\nভুল থেকে শিক্ষা নাও 📖", video: "https://files.catbox.moe/l15d8y.mp4" },
  { caption: "ভালোবাসা পেতে হলে আগে নিজেকে ভালোবাসো ❤️\nনিজের যত্ন নাও 💫\nনিজেই নিজের happiness 😊🌸", video: "https://files.catbox.moe/22enjn.mp4" },
  { caption: "ছোট ছোট মুহূর্ত উপভোগ করো 📸\nএইগুলোই একদিন স্মৃতি হবে 💖\nহাসো, খেলো, বাঁচো 😊✨", video: "https://files.catbox.moe/gitfya.mp4" },
  { caption: "জীবন একটা যুদ্ধ ⚔️\nহার মানলে শেষ 😔\nলড়াই চালিয়ে যাও 💪🔥", video: "https://files.catbox.moe/src6qb.mp4" },
  { caption: "চুপ থাকা সবসময় দুর্বলতা না 🤫\nকখনো এটা শক্তি 💯\nসব কথা বলার দরকার নেই 😌", video: "https://files.catbox.moe/9iqdo0.mp4" }
];

const footer = "\n✢━━━━━━━━━━━━━━━✢\n--❖(✷‿𝐍𝐈𝐉𝐇𝐔𝐌-𝐁𝐎𝐓‿✷)❖--\n✢━━━━━━━━━━━━━━━✢\n[সিয়াম বসের ফ্রেন্ড ফারহানের ভয়েজ]\n✢━━━━━━━━━━━━━━━✢\n(✷‿𝐎𝐖𝐍𝐄𝐑:-𝐒𝐈𝐘𝐀𝐌‿✷)";

module.exports = {
  config: {
    name: "voice",
    aliases: ["Voice", "fk"],
    version: "1.9",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Random captions with video and owner link",
    longDescription: "Bangla + English captions with direct video and owner contact link",
    category: "𝗙𝗨𝗡",
    guide: "{pn}"
  },
  onStart: async function ({ bot, message, config }) {
    try {
      await sendVideoPage({
        bot,
        chatId: message.chat.id,
        userId: message.from.id,
        items: videos.map(item => ({ video: item.video, caption: item.caption + footer })),
        config
      });
    } catch (error) {
      console.error("[VOICE_COMMAND]", error);
      await bot.sendMessage(message.chat.id, "❌ Video load failed. Please try again.");
    }
  }
};
