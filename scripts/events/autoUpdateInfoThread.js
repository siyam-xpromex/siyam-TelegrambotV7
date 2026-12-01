const fs = require("fs");
const path = require("path");

module.exports = {
  config: { name: "autoUpdateThreadInfo", version: "1.4", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  onStart: async ({ event }) => {
    if (!event || !event.chat) return;
    const dir = path.join(__dirname, "data");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, "telegram-chats.json");
    let data = {};
    try { data = JSON.parse(fs.readFileSync(file, "utf8")); } catch (_) {}
    const id = String(event.chat.id);
    data[id] = data[id] || { members: {}, admins: [], title: event.chat.title || "" };
    const chat = data[id];
    if (event.type === "new_chat_members" && event.user) {
      chat.members[String(event.user.id)] = { id: event.user.id, name: [event.user.first_name, event.user.last_name].filter(Boolean).join(" "), inGroup: true };
    }
    if (event.type === "left_chat_member" && event.user && chat.members[String(event.user.id)]) {
      chat.members[String(event.user.id)].inGroup = false;
    }
    if (event.chat.title) chat.title = event.chat.title;
    if (event.type === "chat_member" && event.new_chat_member) {
      const member = event.new_chat_member;
      const user = member.user;
      chat.members[String(user.id)] = { id: user.id, name: [user.first_name, user.last_name].filter(Boolean).join(" "), inGroup: !["left", "kicked"].includes(member.status) };
      if (member.status === "administrator" || member.status === "creator") {
        if (!chat.admins.includes(user.id)) chat.admins.push(user.id);
      } else chat.admins = chat.admins.filter(id => id !== user.id);
    }
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }
};
