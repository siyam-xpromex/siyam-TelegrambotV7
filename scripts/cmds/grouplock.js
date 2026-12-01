module.exports = {
  config: { name: "grouplock", aliases: ["lock", "lockbox"], version: "11.0.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "box-protection", role: 1, countDown: 5, guide: "{pn} on | {pn} off" },
  onStart: async ({ bot, message, args }) => {
    if (!["group","supergroup"].includes(message.chat.type)) return bot.sendMessage(message.chat.id, "This command works in groups only.");
    const action = String(args[0] || "").toLowerCase();
    if (!["on","off"].includes(action)) return bot.sendMessage(message.chat.id, "Usage: /grouplock on OR /grouplock off");
    const locked = action === "on";
    const permissions = {
      can_send_messages: !locked,
      can_send_audios: !locked,
      can_send_documents: !locked,
      can_send_photos: !locked,
      can_send_videos: !locked,
      can_send_video_notes: !locked,
      can_send_voice_notes: !locked,
      can_send_polls: !locked,
      can_send_other_messages: !locked,
      can_add_web_page_previews: !locked
    };
    try {
      await bot.setChatPermissions(message.chat.id, permissions);
      return bot.sendMessage(message.chat.id, locked ? "🔒 Group chat locked. Members cannot send messages." : "🔓 Group chat unlocked.");
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not update group permissions. Make the bot an administrator.\n" + error.message);
    }
  }
};
