const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: { name: "warn", version: "1.0", author: "SIYAM", category: "moderation", role: 1, countDown: 3, guide: "{pn} (reply) | {pn} list | {pn} clear (reply)" },
  onStart: async ({ bot, message, args, config }) => {
    const chatId = String(message.chat.id);
    const action = String(args[0] || "").toLowerCase();
    const target = message.reply_to_message?.from?.id || (/^\d+$/.test(args[0] || "") ? Number(args[0]) : null);
    config.warnData ||= {};
    config.warnData[chatId] ||= { warn: [] };
    const list = config.warnData[chatId].warn ||= [];
    if (action === "list") {
      const text = list.length ? list.map((item,i) => (i+1) + ". " + item.userID + " — " + item.list + " warning(s)").join("\n") : "No warnings recorded.";
      return bot.sendMessage(message.chat.id, "⚠️ WARNING LIST\n━━━━━━━━━━━━━━\n" + text);
    }
    if (action === "clear") {
      const id = message.reply_to_message?.from?.id || Number(args[1]);
      if (!id) return bot.sendMessage(message.chat.id, "Reply to a user with /warn clear.");
      config.warnData[chatId].warn = list.filter(item => String(item.userID) !== String(id));
      save(config);
      return bot.sendMessage(message.chat.id, "✅ Warnings cleared for " + id);
    }
    if (action === "unban") {
      const id = Number(args[1]) || message.reply_to_message?.from?.id;
      if (!id) return bot.sendMessage(message.chat.id, "Usage: /warn unban <user ID>");
      try { await bot.unbanChatMember(message.chat.id, id, { only_if_banned: true }); }
      catch (error) { return bot.sendMessage(message.chat.id, "❌ Unban failed: " + error.message); }
      config.warnData[chatId].warn = list.filter(item => String(item.userID) !== String(id));
      save(config);
      return bot.sendMessage(message.chat.id, "✅ User unbanned and warning record cleared.");
    }
    if (!target) return bot.sendMessage(message.chat.id, "Reply to a user's message with /warn. Use /warn list to view warnings.");
    if (target === message.from.id) return bot.sendMessage(message.chat.id, "❌ You cannot warn yourself.");
    let record = list.find(item => String(item.userID) === String(target));
    if (!record) { record = { userID: String(target), list: 0 }; list.push(record); }
    record.list = Number(record.list || 0) + 1;
    save(config);
    if (record.list >= 3) {
      try {
        await bot.banChatMember(message.chat.id, target);
        return bot.sendMessage(message.chat.id, "🚫 User " + target + " received warning " + record.list + " and was banned after reaching the limit.");
      } catch (error) {
        return bot.sendMessage(message.chat.id, "⚠️ Warning " + record.list + " recorded. Bot needs admin ban permission to enforce the limit.");
      }
    }
    return bot.sendMessage(message.chat.id, "⚠️ WARNING " + record.list + "/3\nUser: " + target);
  }
};
