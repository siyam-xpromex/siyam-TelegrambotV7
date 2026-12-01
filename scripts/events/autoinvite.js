module.exports = {
  config: { name: "autoinvite", version: "2.5", author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  onStart: async ({ event }) => {
    // Telegram bots cannot force-add a user who left a group.
    // This event is intentionally passive; users must rejoin through an invite link.
    if (event && event.type === "left_chat_member") return;
  }
};
