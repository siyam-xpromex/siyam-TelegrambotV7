module.exports = {
  config: { name: "botLogger", version: "2.1", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  onStart: async ({ bot, config, event }) => {
    const target = config.eventLogChatId;
    if (!target || !event || !["my_chat_member", "chat_member"].includes(event.type)) return;
    const oldStatus = event.old_chat_member && event.old_chat_member.status;
    const newStatus = event.new_chat_member && event.new_chat_member.status;
    if (!newStatus || oldStatus === newStatus) return;
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "2-digit", month: "2-digit", year: "numeric" }).format(now);
    const time = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now);
    const chat = event.chat || {};
    const user = event.new_chat_member.user || {};
    const action = ["member", "administrator", "creator"].includes(newStatus) ? "BOT / MEMBER ADDED" : "BOT / MEMBER LEFT OR REMOVED";
    const logMessage = `» 👑 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑
───────────────
» 🚨 ${action}
» 📌 Group: ${chat.title || "Private chat"}
» 🆔 Group ID: ${chat.id || "Unknown"}
» 👤 User: ${[user.first_name, user.last_name].filter(Boolean).join(" ") || "Unknown"}
» 🆔 User ID: ${user.id || "Unknown"}
» 📅 Date: ${date}
» ⏰ Time: ${time}
───────────────
» 🧚‍♀️𝗡𝗜𝗝𝗛𝗨𝗠 𝗖𝗛𝗔𝗧𝗕𝗢𝗧`;
    try { await bot.sendMessage(target, logMessage); }
    catch (err) { console.error("[BotLogger Telegram Error]:", err.message); }
  }
};
