const backgroundImages = [
  "https://i.imgur.com/XVRFwns.jpeg",
  "https://i.imgur.com/DXXvgjb.png",
  "https://i.imgur.com/LwoDuzZ.jpeg",
  "https://i.imgur.com/mtSrSYh.jpeg",
  "https://i.imgur.com/IVvEBc4.jpeg",
  "https://i.imgur.com/uJcd1bf.jpeg"
];
const botJoinImages = ["https://i.imgur.com/y5a5BBP.jpeg", "https://i.imgur.com/586Aq55.jpeg"];
const SPECIAL_THREAD_ID = "1018073844423801";

module.exports = {
  config: { name: "welcome", version: "2.1", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  onStart: async ({ bot, config, event }) => {
    if (!event || event.type !== "new_chat_members" || !event.user) return;
    const user = event.user;
    const userName = [user.first_name, user.last_name].filter(Boolean).join(" ") || "friend";
    const memberCount = event.chat.member_count || "—";
    if (String(event.chat.id) === SPECIAL_THREAD_ID) {
      const specialRulesMessage = `📢 Swagatam @${userName}

『░⃟̎̎̎̎̐𝄞𝐅𝐑𝐈𝐄𝐍𝐃𝐒' 𝄟≛⃝𝐕𝐈𝐃𝐄𝐎≛⃝𝄟𝐁𝐎𝐗░⃟̎̎̎̎̐』

          📜 𝐕𝐈𝐃𝐄𝐎 𝐁𝐎𝐗 𝐑𝐔𝐋𝐄𝐒

⚠️ গ্রুপে থাকলে নিচের নিয়মগুলো অবশ্যই মেনে চলতে হবে।

1️⃣ শুধুমাত্র ভিডিও দেওয়া যাবে।

2️⃣ ১৮+ বা অশ্লীল কোনো ভিডিও/কনটেন্ট
সম্পূর্ণ নিষিদ্ধ।

3️⃣ অপ্রয়োজনীয় মেনশন (@) অথবা
📢 স্পিকার/ট্যাক্স দেওয়া সম্পূর্ণ নিষিদ্ধ।

4️⃣ ইনবক্সে বিরক্ত করা বা গ্রুপ থেকে
ইনবক্সে ডাকা যাবে না।

5️⃣ গালাগালি, ঝগড়া, অপমানজনক ভাষা ও
ধর্মীয়/রাজনৈতিক বিতর্কের ভিডিও
সম্পূর্ণ নিষিদ্ধ।

6️⃣ স্প্যাম, ফ্লাড বা একই পোস্ট
বারবার দেওয়া যাবে না।

7️⃣ অন্য গ্রুপ বা পেজের অযথা
প্রচার (Promotion) সম্পূর্ণ নিষিদ্ধ।

8️⃣ একটি ভিডিওতে কমপক্ষে ৫টি রিয়্যাক্ট
না হওয়া পর্যন্ত দ্বিতীয় ভিডিও
দেওয়া সম্পূর্ণ নিষিদ্ধ।

9️⃣ অ্যাডমিন বা মডারেটরের সিদ্ধান্ত
সবাইকে সম্মান করতে হবে।

🔟 কোনো সমস্যা হলে সরাসরি
অ্যাডমিনের সাথে যোগাযোগ করুন।

1️⃣1️⃣ নিয়ম ভঙ্গ করলে সতর্কতা ছাড়াই
কিক বা রিমুভ করা হবে।

━━━━━━━━━━━━━━━━━━

𝗢𝗪𝗡𝗘𝗥 ➜ 𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍`;
      await bot.sendMessage(event.chat.id, specialRulesMessage);
      return;
    }
    const template = config.settings?.welcomeMessage;
    const text = template
      ? template.replace(/\\{userName\\}/g, userName)
          .replace(/\\{groupName\\}/g, event.chat.title || "Group")
          .replace(/\\{addedBy\\}/g, event.addedBy || "Telegram member")
      : `🌸 𝐖𝐄𝐋𝐂𝐎𝐌𝐄 🌸
━━━━━━━━━━━━
🌷 𝐍𝐚𝐦𝐞: ${userName}
🏷️ 𝐆𝐫𝐨𝐮𝐩: ${event.chat.title || "Group"}
🔢 𝐌𝐞𝐦𝐛𝐞𝐫 #${memberCount}
👤 𝐀𝐝𝐝𝐞𝐝 by: ${event.addedBy || "Telegram member"}
━━━━━━━━━━━━
𝐄𝐧𝐣𝐨𝐲 𝐲𝐨𝐮𝐫 𝐬𝐭𝐚𝐲! 😊`;
    const image = backgroundImages[Math.floor(Math.random() * backgroundImages.length)];
    try { await bot.sendPhoto(event.chat.id, image, { caption: text }); }
    catch (_) { await bot.sendMessage(event.chat.id, text); }
  }
};
