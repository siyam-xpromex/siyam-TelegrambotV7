const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: { name: "setrole", version: "1.0", author: "SIYAM", category: "owner", role: 2, countDown: 3, guide: "{pn} add (reply to user) | {pn} remove <user ID>" },
  onStart: async ({ bot, message, args, config }) => {
    const action = String(args[0] || "").toLowerCase();
    const target = message.reply_to_message?.from?.id || (/^\d+$/.test(args[1] || "") ? Number(args[1]) : null);
    if (!["add","remove"].includes(action) || !target) {
      return bot.sendMessage(message.chat.id, "Usage: /setrole add (reply to user) OR /setrole remove <user ID>");
    }
    config.adminIds = Array.isArray(config.adminIds) ? config.adminIds.map(String) : [];
    const id = String(target);
    if (action === "add" && !config.adminIds.includes(id)) config.adminIds.push(id);
    if (action === "remove") config.adminIds = config.adminIds.filter(item => item !== id);
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save admin list: " + error.message); }
    return bot.sendMessage(message.chat.id, action === "add" ? "✅ Admin added: " + id : "✅ Admin removed: " + id);
  }
};
