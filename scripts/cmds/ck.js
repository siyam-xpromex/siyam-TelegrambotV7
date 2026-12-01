const { inspect } = require("node:util");

module.exports = {
  config: {
    name: "ck",
    version: "1.2",
    permission: 0,
    credits: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    prefix: true,
    description: "Reply or tag to get user info",
    category: "Media",
    usages: "[reply/tag/box/admin]",
    cooldowns: 4,
    dependencies: {}
  },
  onStart: async function ({ bot, message, event, args, api }) {
    const targetId = event.messageReply?.senderID || Object.keys(event.mentions || {})[0] || event.senderID;
    try {
      if (args[0] === "admin") {
        const admins = await bot.getChatAdministrators(message.chat.id);
        return message.reply("👮 Group admins\n" + admins.map(x => "• " + [x.user.first_name, x.user.last_name].filter(Boolean).join(" ") + " — " + x.user.id).join("\n"));
      }
      const user = await bot.getChat(targetId);
      const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Unknown";
      const text = "📝 𝐍𝐚𝐦𝐞: " + name + "\n🆔 𝐓𝐞𝐥𝐞𝐠𝐫𝐚𝐦 𝐈𝐃: " + targetId + "\n🔗 𝐔𝐬𝐞𝐫𝐧𝐚𝐦𝐞: " + (user.username ? "@" + user.username : "None") + "\n🤖 𝐁𝐨𝐭: " + (user.is_bot ? "Yes" : "No") + "\n\nFacebook gender/friend/vanity fields are not exposed by Telegram.";
      return message.reply(text);
    } catch (error) {
      return message.reply("ইউজার ইনফো পাওয়া যায়নি। ওই ব্যবহারকারীকে আগে বটের সঙ্গে /start করতে হতে পারে।");
    }
  }
};
