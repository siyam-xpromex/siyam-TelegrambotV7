const LOCKED_AUTHOR = "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍";
if (!global.babaAutoTargets) global.babaAutoTargets = {};

module.exports = {
  config: {
    name: "baba",
    aliases: ["bhobisshot", "babaon", "babaoff"],
    version: "4.0.0",
    role: 0,
    author: LOCKED_AUTHOR,
    shortDescription: "Magical Fortune Predictor & Auto Target 🔮",
    longDescription: "Predicts funny future with loading message and continuous auto-reply mode.",
    category: "fun",
    guide: { en: "{pn} | {pn} @mention | {pn} on @mention | {pn} off" }
  },

  onStart: async function ({ api, event, args, message }) {
    const targetID = getTargetID(event);
    if (args[0]?.toLowerCase() === "on") {
      if (!targetID || targetID === event.senderID) {
        return message.reply("⚠️ যাকে অটো টার্গেট করতে চান তাকে মেনশন করুন বা তার মেসেজে রিপ্লাই দিন।");
      }
      global.babaAutoTargets[targetID] = true;
      return message.reply("✅ এই সদস্যের জন্য বাবা সিয়ামের অটো ভবিষ্যৎবাণী চালু করা হলো।");
    }
    if (args[0]?.toLowerCase() === "off") {
      if (targetID && global.babaAutoTargets[targetID]) delete global.babaAutoTargets[targetID];
      else global.babaAutoTargets = {};
      return message.reply("❌ অটো ভবিষ্যৎবাণী মোড বন্ধ করা হলো।");
    }
    return runBabaPrediction(api, event, event.senderID, targetID, message);
  },

  handleEvent: async function ({ api, event, message }) {
    if (!event?.senderID || String(event.senderID) === String(api.getCurrentUserID())) return;
    if (global.babaAutoTargets?.[String(event.senderID)]) {
      return runBabaPrediction(api, event, event.senderID, event.senderID, message);
    }
  }
};

function getTargetID(event) {
  if (event?.messageReply?.senderID) return String(event.messageReply.senderID);
  const mention = Object.keys(event?.mentions || {})[0];
  return mention ? String(mention) : String(event?.senderID || "");
}

async function getName(api, event, userID) {
  try {
    const info = await api.getUserInfo(userID);
    if (info?.[String(userID)]?.name) return info[String(userID)].name;
  } catch {}
  const mention = event?.mentions?.[String(userID)];
  if (mention) return String(mention).replace(/^@/, "").trim();
  return String(userID) === String(event?.senderID) ? "🌐 COMMANDER USER" : "🎯 TARGET USER";
}

async function runBabaPrediction(api, event, senderID, targetID, message) {
  const titles = [
    "প্রেমের কাঙ্গাল 💔", "প্যারালাল জগতের লুচু 🦉", "জাতীয় ছ্যাঁকা খোর 🍳",
    "অনলাইন সিরিয়াল কিলার 🕶️", "ফাঁকে পড়ে সিঙ্গেল 🐸", "ডিজিটাল মজনু 📱",
    "লুকানো ক্রাশের ভিকটিম 💘", "প্যাড়া মাস্টার ৩০০০ ⚡", "ফেসবুকের বিখ্যাত ফাপরবাজ 📢",
    "চিপাগলির লেজেন্ড 😼", "অনলাইন ভণ্ড সাধু 🧙‍♂️", "ক্রাশের বড় ভাই/বোন 🤣",
    "ফেসবুকের কিপটা সম্রাট 🪙", "সিঙ্গেল সমাজের সভাপতি 👑", "ফেসবুক সেলিব্রিটি (মনে মনে) 🌟",
    "প্রেম প্রস্তাব প্রত্যাখ্যাত ভভুক্তভোগী 🥀", "ইনবক্সের বিরতিহীন ডিস্টারবার 📩",
    "চিল মানসিকতার পাগল 🤪", "ফেসবুকের রহস্যময় প্রাণী 🦖", "সবজান্তা শমসের 🧠",
    "টিকটক লেভেল সেলিব্রিটি 💃", "রাতের আঁধারের পেঁচা 🦉", "চা-খোর সম্রাট ☕"
  ];
  const predictions = [
    "খুব শীঘ্রই তোমার জীবনে একটা বিড়াল ঢুকে প্যান্ট নষ্ট করবে! 🐱",
    "আগামী ২৪ ঘণ্টার মধ্যে তুমি একটা বিশাল লেভেলের বাঁশ খাইতে যাচ্ছো! 🎍",
    "তোমার ক্রাশ আগামী কাল ভুল করে তোমায় 'আই লাভ ইউ' পাঠিয়ে ফেলবে! 💌",
    "আজ রাতে স্বপ্ন দেখবে তুমি আকাশে উড়ছো, কিন্তু সকালে উঠে দেখবে খাট থেকে পড়ে গেছো! 🛌",
    "খুব দ্রুত তোমার পকেটে ৫০ টাকা পাওয়া যাবে যা তুমি ভুলেই গিয়েছিলে! 💸",
    "আজকের পর থেকে তোমার চেহারা দেখলে ফোনের ফেসলকও কাজ করবে না! 🗿",
    "ভবিষ্যতে তুমি অনেক বড় ধনী হবে— তবে শুধু Free Fire এর ডায়মন্ডের দিক দিয়ে! 💎😆",
    "তোমার ফেসবুক আইডিতে খুব দ্রুত এক হাজার রিঅ্যাক্ট আসার সম্ভাবনা আছে (স্বপ্নে)! 💤",
    "আগামী সপ্তাহে তুমি রাস্তায় চলতে গিয়ে বিখ্যাত কারও জুতোয় পা দিয়ে ফেলবে! 👟",
    "তোমার বন্ধু আগামীকালে তোমায় একটা ফ্রিতে বিরিয়ানি খাওয়াতে পারে! 🍲",
    "তোমার কপালে চরম লেভেলের প্যারা লেখা আছে, সাবধানে থেকো! ⚠️",
    "আজ রাতে ঘুমানোর সময় তোমার মশা মারার ব্যাট নষ্ট হয়ে যাবে! 🦟",
    "তোমার ক্রাশ অন্য কারও সাথে চ্যাট করতে গিয়ে তোমাকে দুর্ঘটনাবশত স্ক্রিনশট পাঠাবে! 📸",
    "চা খেতে গিয়ে তোমার শার্টে গরম চা পড়ে একটা বিশ্বমানচিত্র তৈরি হবে! ☕",
    "তোমার কপাল এতোই ভালো যে আগামী ১ বছর তোমার কোনো সিঙ্গেল থাকার ভয় নেই! ❤️",
    "আজ রাত ৩টায় তোমার মনে হবে বিরিয়ানি খাওয়া দরকার কিন্তু ফ্রিজে কিছুই পাবে না! 🍗",
    "তুমি জলদি একটা ট্রল পেজের মেইন ভিকটিম হতে যাচ্ছো! 🎭"
  ];
  const luckyItems = [
    "ভাঙা চামচ 🥄", "পুরোনো মোজা 🧦", "পঁচা ডিম 🥚", "প্লাস্টিকের বোতল 🍾",
    "ছেঁড়া জুতো 👟", "মশারি 🕸️", "জং ধরা পেরেক 📌", "কাঁচা মরিচ 🌶️",
    "ফুটো হওয়া বালতি 🪣", "বন্ধ হওয়া ঘড়ি ⏰", "পুরোনো দেওয়াশলাই 🧨",
    "খালি ডালের কোটা 🫙", "ছেঁড়া হেডফোন 🎧", "কাচের মার্বেল 🔮",
    "এক টাকার ফুটো কয়েন 🪙", "প্লাস্টিকের চিরুনি 🪮", "মরিচা ধরা চাবি 🔑",
    "ময়লার ঝুড়ি 🗑️", "ভাঙা পাওয়ার ব্যাংক 🔋", "শুকনো লেবু 🍋"
  ];
  const pick = list => list[Math.floor(Math.random() * list.length)];
  try {
    const senderName = await getName(api, event, senderID);
    const targetName = await getName(api, event, targetID);
    const result = `🔮 » 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑
━━━━━━━━━━━━━━━━━━

👤 𝗖 𝗢 𝗥: ${senderName}
🎯 𝗧𝗔𝗥𝗚𝗘𝗧: ${targetName}

🛡️ গোপন টাইটেল: ${pick(titles)}
❤️ লাভ মিটার: ${Math.floor(Math.random() * 101)}%
🍀 লাকি আইটেম: ${pick(luckyItems)}

📜 ভবিষ্যতের বাণী:
» ${pick(predictions)}

━━━━━━━━━━━━━━━━━━
🏆 » 𝐍𝐈𝐉𝐇𝐔𝐌-𝐂𝐇𝐀𝐓-𝗕𝗢𝗧 📡`;
    return message.reply(result);
  } catch (error) {
    console.error("[BABA]", error);
  }
}
