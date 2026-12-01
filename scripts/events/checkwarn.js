module.exports = {
  config: { name: "checkwarn", version: "1.3", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  langs: {
    vi: { warn: "Thành viên %1 đã bị cảnh cáo đủ 3 lần trước đó và bị ban khỏi box chat\\n- Name: %1\\n- Uid: %2\\n- Để gỡ ban vui lòng sử dụng lệnh \"%3warn unban <uid>\"", needPermission: "Bot cần quyền quản trị viên để kick thành viên bị ban" },
    en: { warn: "Member %1 has been warned 3 times before and has been banned from the chat box\\n- Name: %1\\n- Uid: %2\\n- To unban, please use the \"%3warn unban <uid>\" command", needPermission: "Bot needs administrator permission to kick banned members" }
  },
  onStart: async ({ bot, event, config }) => {
    if (!event || event.type !== "new_chat_members" || !event.user) return;
    const chatData = config.warnData && config.warnData[String(event.chat.id)];
    const list = chatData && chatData.warn;
    if (!Array.isArray(list)) return;
    const found = list.find(item => String(item.userID) === String(event.user.id));
    if (!found || Number(found.list) < 3) return;
    const name = [event.user.first_name, event.user.last_name].filter(Boolean).join(" ");
    const prefix = config.prefix || "/";
    await bot.sendMessage(event.chat.id, `Member ${name} has been warned 3 times before and has been banned from the chat box\\n- Name: ${name}\\n- Uid: ${event.user.id}\\n- To unban, please use the "${prefix}warn unban ${event.user.id}" command`);
    try { await bot.banChatMember(event.chat.id, event.user.id); }
    catch (err) { await bot.sendMessage(event.chat.id, "Bot needs administrator permission to kick banned members"); }
  }
};
