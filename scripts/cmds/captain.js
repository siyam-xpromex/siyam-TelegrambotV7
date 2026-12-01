const { sendVideoPage } = require("../../bot/videoPager");
const videos = [
  "https://drive.google.com/uc?id=1Z-6qll7ACq8Ka1pKpnC3guGcXU0gNvoL",
  "https://drive.google.com/uc?id=1YHm_oC7xItLokbt_MCWu-VdMGavvx-G4",
  "https://drive.google.com/uc?id=1YvDanPpMZKK4s547h9Bsf0uL719AvVEG",
  "https://drive.google.com/uc?id=1YemK-RQH3gUX_I9ThgNJLC89yPF-VtEY",
  "https://drive.google.com/uc?id=1YN25UGQQCpZvN29Y5a84ZCYlL-rc_JL_",
  "https://drive.google.com/uc?id=1YXbox7CyKc6Gu-56WAtAPlxSTs51Yo9n",
  "https://drive.google.com/uc?id=1YNVe1cEM0JM3lj7sU49tuJn4-8ASYVd8",
  "https://drive.google.com/uc?id=1ZDjeuPfIyUkovgmJCRsE7vE67aOe0Sp2",
  "https://drive.google.com/uc?id=1YcJciCtidcUxRGihUyx2uDgDg3cBYUE5",
  "https://drive.google.com/uc?id=1ZIE6xPwXg6_oxG0K7xCWKS04MNyag3QL",
  "https://drive.google.com/uc?id=1ZF9cOD_fj26rpWDf6WOjUQNz8QuRJhkv",
  "https://drive.google.com/uc?id=1ZAXQwA5BsnN555FrWii2bb-kdLaoMxLP",
  "https://drive.google.com/uc?id=1YvWRk-wQ_I8kuJzOuw2Mx7Q-Rrgbw6CT",
  "https://drive.google.com/uc?id=1Z8vKgEBUkKbwgMPvv_6K_lvVsrBca_X8",
  "https://drive.google.com/uc?id=1ZG-BJq7pP4oh93U6tHIKuYvZ8XiidlCV"
];
const captions = [
  "=== 「𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍」 ===\n--❖-- 𝐍𝐈𝐉𝐇𝐔𝐌-𝐁𝐎𝐓(✷‿✷) --❖--\n✢━━━━━━━━━━━━━━━✢\n🐰🍒শী্ঁত্ঁ শী্ঁত্ঁ ভা্ঁব্ঁ কি্ঁসে্ঁর্ঁ জা্ঁনি্ঁ এ্ঁক্ঁটা্ঁ অ্ঁভা্ঁব্ঁ_🙊🙈\n✢━━━━━━━━━━━━━━━✢\n𝐂𝐫𝐞𝐚𝐭𝐨𝐫 : 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍(✷‿✷)",
  "=== 「𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍」 ===\n--❖-- 𝐍𝐈𝐉𝐇𝐔𝐌-𝐁𝐎𝐓(✷‿✷) --❖--\n--𝐋𝐨𝐯𝐞 𝐢'𝐬 𝐁𝐞𝐚𝐮𝐭𝐢𝐟𝐮𝐥 __☺️🦋\n-ভালোবাসা সুন্দর ___,🖤🦋\n- যদি প্রিয় মানুষটি সঠিক হয়....!☺️🖤🙂\n✢━━━━━━━━━━━━━━━✢\n𝐎𝐖𝐍𝐄𝐑:- 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍(✷‿✷)",
  "=== 「𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍」 ===\n❥◎⃝! শূন্যতায় ভাসি🙃\n❥কখনো হাসি -😁💚_আবার কাঁদি!-😅\n❥বেলা শেষে 🌌শূন্যতায় জড়িয়ে ও পূর্ণতা খুঁজি😊❤\n✢━━━━━━━━━━━━━━━✢\n𝐎𝐖𝐍𝐄𝐑:- 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍"
];
module.exports = {
  config: {
    name: "captain",
    version: "2.0.0",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Sad video sender 😢",
    longDescription: "Sends random sad video with emotional captions 💔",
    category: "media",
    guide: { en: "{pn}" }
  },
  onStart: async function ({ bot, message, config }) {
    const items = videos.map((video, index) => ({
      video,
      caption: captions[index % captions.length]
    }));
    try {
      return await sendVideoPage({ bot, chatId: message.chat.id, userId: message.from.id, items, config });
    } catch (error) {
      console.error("[CAPTAIN_COMMAND]", error.message);
      return bot.sendMessage(message.chat.id, "❌ Video could not be loaded. Please try again later.");
    }
  }
};
