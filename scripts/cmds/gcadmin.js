module.exports = {
  config: {
    name: "gcadmin",
    aliases: ["groupadmin", "admingc", "admingroup", "gcadminlist", "gcremove"],
    version: "2.0",
    author: "𝐒𝐈𝐘𝐀𝐌",
    category: "box chat",
    role: 1,
    countDown: 3,
    guide: "{pn}"
  },
  onStart: async ({ bot, message }) => {
    try {
      const admins = await bot.getChatAdministrators(message.chat.id);
      const lines = admins.map((item, i) => {
        const u = item.user;
        const name = [u.first_name, u.last_name].filter(Boolean).join(" ");
        return (i + 1) + ". " + name + (u.username ? " (@" + u.username + ")" : "") + " — " + item.status;
      });
      return bot.sendMessage(message.chat.id, "👑 GROUP ADMINS\n━━━━━━━━━━━━━━\n" + lines.join("\n"));
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ Could not fetch administrators: " + error.message);
    }
  }
};
