const captions = [
  "😅💔 এমন কি ভুল করলাম আমি যে, আপনি আমার সাথে কথা বলাই বন্ধ করে দিলেন...?",
  "😅❤️‍🩹 যোগাযোগ আর কখনোই হবে না, শুধু মনে থাকবে আমাদেরও একটা মায়ার সম্পর্ক ছিলো..!!",
  "💔😔 তাকে পাওয়ার আশা ছাড়িনি, কারণ তাকে অনেক বেশি ভালোবাসি।",
  "💔 ছায়া সবসময় পাশে থাকে, মায়া সবসময় থাকে না।",
  "😓🥀 তার কথা মনে পড়লে চোখ দিয়ে পানি পড়ে...",
  "😅 জীবনটা অল্পই ছিল, গল্পটা ছিল বেশ; সুখের আগে দুঃখে জীবন শেষ।",
  "😅❤️‍🩹 মনে তুমি থাকলেও, তোমার মনে আমি নেই।",
  "🥹 সবাই যদি পূর্ণতা পায়, তাহলে শূন্যতা নেবে কে?"
];

module.exports = {
  config: {
    name: "caption",
    version: "3.0.0",
    author: "SIYAM",
    role: 0,
    countDown: 2,
    category: "fun",
    guide: { en: "Auto Sad Caption Reply" }
  },
  onStart: async function ({ bot, message }) {
    const caption = captions[Math.floor(Math.random() * captions.length)];
    return bot.sendMessage(message.chat.id, caption);
  },
  onChat: async function ({ bot, message }) {
    const text=String(message.text || "").toLowerCase().trim();
    if (!["caption","ক্যাপশন","স্যাড"].some(word=>text.includes(word))) return;
    const caption=captions[Math.floor(Math.random() * captions.length)];
    return bot.sendMessage(message.chat.id, caption, { reply_to_message_id: message.message_id });
  }
};
