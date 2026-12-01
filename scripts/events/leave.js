const getSession = hour => hour <= 10 ? "morning" : hour <= 12 ? "noon" : hour <= 18 ? "afternoon" : "evening";

module.exports = {
  config: { name: "leave", version: "1.5", author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  langs: {
    vi: { session1: "sáng", session2: "trưa", session3: "chiều", session4: "tối", leaveType1: "tự rời", defaultLeaveMessage: "{userName} đã {type} khỏi nhóm" },
    en: { session1: "morning", session2: "noon", session3: "afternoon", session4: "evening", leaveType1: "left", defaultLeaveMessage: "{userName} {type} the group" }
  },
  onStart: async ({ bot, config, event }) => {
    if (!event || event.type !== "left_chat_member" || !config.settings?.sendLeaveMessage) return;
    const user = event.user || {};
    const userName = [user.first_name, user.last_name].filter(Boolean).join(" ") || "A member";
    const hour = Number(new Intl.DateTimeFormat("en", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Dhaka" }).format(new Date()));
    const session = getSession(hour);
    const template = config.settings.leaveMessage || "{userName} {type} the group";
    const text = template.replace(/\{userName\}|\{userNameTag\}/g, userName)
      .replace(/\{type\}/g, "left")
      .replace(/\{threadName\}|\{boxName\}/g, event.chat.title || "the group")
      .replace(/\{time\}/g, String(hour)).replace(/\{session\}/g, session);
    await bot.sendMessage(event.chat.id, text);
  }
};
