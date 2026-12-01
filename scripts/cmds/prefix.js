const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: {
    name: "prefix",
    version: "3.5",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    usePrefix: false,
    description: "Show or change bot command prefix",
    category: "config",
    guide: "{pn} | {pn} <new-prefix>"
  },
  onStart: async function ({ bot, message, args, config }) {
    if (!args[0]) return bot.sendMessage(message.chat.id,
      "⚙️ CURRENT PREFIX\nGlobal prefix: " + (config.prefix || "/") +
      "\nUsage: /prefix <new-prefix>");
    if (String(message.from.id) !== String(config.ownerId || "")) {
      return bot.sendMessage(message.chat.id, "⛔ Only the configured Owner can change the global prefix.");
    }
    const next = args[0];
    if (next.length > 3 || /\s/.test(next)) return bot.sendMessage(message.chat.id, "❌ Prefix must be 1–3 characters without spaces.");
    config.prefix = next;
    try { fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n"); }
    catch (error) { return bot.sendMessage(message.chat.id, "❌ Could not save prefix: " + error.message); }
    return bot.sendMessage(message.chat.id, "✅ Global prefix changed to: " + next + "\nThe new prefix is active immediately.");
  }
};
