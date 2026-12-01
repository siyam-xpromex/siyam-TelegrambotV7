module.exports = {
  config: {
    name: "boxinfo",
    aliases: ["🎁", "বক্সইনফো", "gc2"],
    version: "6.0.0",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 2,
    role: 0,
    shortDescription: "Get official text-only group info with real date & time",
    longDescription: "Fetch official group details including member count and admin count",
    category: "utility",
    guide: "/boxinfo"
  },
  onStart: async function ({ bot, message }) {
    const chatId = message.chat.id;
    try {
      const [chat, count, admins] = await Promise.all([
        bot.getChat(chatId),
        bot.getChatMemberCount(chatId),
        bot.getChatAdministrators(chatId)
      ]);
      const time = new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka" });
      const type = chat.type === "private" ? "Private Chat" : chat.type === "supergroup" ? "Supergroup" : "Group";
      return bot.sendMessage(chatId,
`» 👑 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑
───────────────
📊 𝐆𝐑𝐎𝐔𝐏 𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍
» 🏷️ 𝐆𝐫𝐨𝐮𝐩 𝐍𝐚𝐦𝐞 : ${chat.title || chat.first_name || "Private chat"}
» 🆔 𝐂𝐡𝐚𝐭 𝐈𝐃 : ${chat.id}
» 🗂️ 𝐓𝐲𝐩𝐞 : ${type}
» 👥 𝐌𝐞𝐦𝐛𝐞𝐫𝐬 : ${count}
» 👑 𝐀𝐝𝐦𝐢𝐧𝐬 : ${admins.length}
» ⏰ 𝐃𝐡𝐚𝐤𝐚 𝐓𝐢𝐦𝐞 : ${time}
───────────────
» 🧚‍♀️ ‿𝗡𝗜𝗝𝗛𝗨𝗠 𝗖𝗛𝗔𝗧𝗕𝗢𝗧`);
    } catch (error) {
      return bot.sendMessage(chatId, `❌ Group information could not be loaded.\n${error.message}`);
    }
  }
};
