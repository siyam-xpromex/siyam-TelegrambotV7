const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: { name: "ruls", version: "1.0.3", category: "rules", role: 0, countDown: 3, guide: "{pn} | {pn} set <rules>" },
  onStart: async ({ bot, message, args, config }) => {
    const id = String(message.chat.id);
    config.groupRules ||= {};
    if (String(args[0] || "").toLowerCase() === "set") {
      const verdict = await bot.getChatMember(message.chat.id, message.from.id).catch(() => null);
      const isOwner = String(message.from.id) === String(config.ownerId || "");
      const isAdmin = ["administrator","creator"].includes(verdict?.status) || (config.adminIds || []).map(String).includes(String(message.from.id));
      if (!isOwner && !isAdmin) return bot.sendMessage(message.chat.id, "⛔ Only group admins can change group rules.");
      const rules = args.slice(1).join(" ").trim();
      if (!rules) return bot.sendMessage(message.chat.id, "Usage: /ruls set <rules>");
      config.groupRules[id] = rules; save(config);
      return bot.sendMessage(message.chat.id, "✅ Group rules updated.");
    }
    return bot.sendMessage(message.chat.id, "📜 GROUP RULES\n━━━━━━━━━━━━━━\n" + (config.groupRules[id] || "No group rules have been set.\nAn admin can use /ruls set <rules>."));
  }
};
