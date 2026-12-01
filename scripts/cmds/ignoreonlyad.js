const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: { name: "ignoreonlyad", aliases: ["ignoreadonly", "ignoreonlyadmin", "ignoreadminonly"], version: "1.2", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "owner", role: 2, countDown: 3, guide: "{pn} add <command> | {pn} remove <command> | {pn} list" },
  onStart: async ({ bot, message, args, config, commands }) => {
    config.adminOnly ||= { enabled: false, ignoreCommands: [] };
    config.adminOnly.ignoreCommands = Array.isArray(config.adminOnly.ignoreCommands) ? config.adminOnly.ignoreCommands : [];
    const action = String(args[0] || "").toLowerCase();
    const name = String(args[1] || "").toLowerCase();
    if (action === "list") return bot.sendMessage(message.chat.id, "🛡️ ADMIN-ONLY EXCEPTIONS\n" + (config.adminOnly.ignoreCommands.join("\n") || "No exceptions."));
    if (!["add","remove"].includes(action) || !name) return bot.sendMessage(message.chat.id, "Usage: /ignoreonlyad add <command> | remove <command> | list");
    if (!commands.has(name)) return bot.sendMessage(message.chat.id, "❌ Command not found.");
    if (action === "add" && !config.adminOnly.ignoreCommands.includes(name)) config.adminOnly.ignoreCommands.push(name);
    if (action === "remove") config.adminOnly.ignoreCommands = config.adminOnly.ignoreCommands.filter(item => item !== name);
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
    return bot.sendMessage(message.chat.id, "✅ Admin-only exception list updated.");
  }
};
