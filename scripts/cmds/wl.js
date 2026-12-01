const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: { name: "wl", version: "2.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "owner", role: 2, countDown: 3, guide: "{pn} on/off | {pn} add (reply) | {pn} remove <ID> | {pn} list" },
  onStart: async ({ bot, message, args, config }) => {
    config.whitelist ||= { enabled: false, userIds: [] };
    config.whitelist.userIds = (config.whitelist.userIds || []).map(String);
    const action = String(args[0] || "").toLowerCase();
    const target = message.reply_to_message?.from?.id || (/^\d+$/.test(args[1] || "") ? args[1] : null);
    if (action === "on" || action === "off") {
      config.whitelist.enabled = action === "on"; save(config);
      return bot.sendMessage(message.chat.id, action === "on" ? "🔒 Whitelist enabled." : "🔓 Whitelist disabled.");
    }
    if (action === "list") return bot.sendMessage(message.chat.id, "👥 WHITELIST\n" + (config.whitelist.userIds.join("\n") || "No users added."));
    if (action === "add" && target) {
      if (!config.whitelist.userIds.includes(String(target))) config.whitelist.userIds.push(String(target));
      save(config); return bot.sendMessage(message.chat.id, "✅ User added to whitelist: " + target);
    }
    if (action === "remove" && target) {
      config.whitelist.userIds = config.whitelist.userIds.filter(id => id !== String(target));
      save(config); return bot.sendMessage(message.chat.id, "✅ User removed from whitelist: " + target);
    }
    return bot.sendMessage(message.chat.id, "Usage: /wl on/off | /wl add (reply) | /wl remove <ID> | /wl list");
  }
};
