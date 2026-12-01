const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
function save(config) { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
module.exports = {
  config: { name: "setalias", aliases: ["alias"], version: "1.8", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "config", role: 1, countDown: 3, guide: "{pn} <alias> <command> | {pn} remove <alias> | {pn} list" },
  onStart: async ({ bot, message, args, config, commands }) => {
    const admins = (config.adminIds || []).map(String);
    let isAdmin = admins.includes(String(message.from.id)) || String(config.ownerId || "") === String(message.from.id);
    if (!isAdmin && ["group","supergroup"].includes(message.chat.type)) {
      const member = await bot.getChatMember(message.chat.id, message.from.id).catch(() => null);
      isAdmin = ["administrator","creator"].includes(member?.status);
    }
    if (!isAdmin) return bot.sendMessage(message.chat.id, "⛔ Only bot or group admins can manage command aliases.");
    config.customAliases ||= {};
    const action = String(args[0] || "").toLowerCase();
    if (action === "list") {
      const rows = Object.entries(config.customAliases);
      return bot.sendMessage(message.chat.id, "🔗 CUSTOM ALIASES\n━━━━━━━━━━━━━━\n" + (rows.map(([a,c]) => "/" + a + " → /" + c).join("\n") || "No custom aliases."));
    }
    if (action === "remove") {
      const alias = String(args[1] || "").toLowerCase();
      if (!alias || !config.customAliases[alias]) return bot.sendMessage(message.chat.id, "Alias not found.");
      delete config.customAliases[alias]; save(config);
      return bot.sendMessage(message.chat.id, "✅ Alias removed: " + alias);
    }
    const alias = action;
    const commandName = String(args[1] || "").toLowerCase();
    if (!/^[a-z0-9_]{1,32}$/.test(alias) || !commandName) return bot.sendMessage(message.chat.id, "Usage: /setalias <alias> <command> | /setalias remove <alias> | /setalias list");
    if (commands.has(alias)) return bot.sendMessage(message.chat.id, "❌ This alias conflicts with a built-in command.");
    if (!commands.has(commandName)) return bot.sendMessage(message.chat.id, "❌ Target command not found.");
    config.customAliases[alias] = commandName;
    try { save(config); } catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save alias: " + error.message); }
    return bot.sendMessage(message.chat.id, "✅ Custom alias created: /" + alias + " → /" + commandName);
  }
};
