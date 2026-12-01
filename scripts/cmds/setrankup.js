const fs = require("fs");
const path = require("path");
const configPath = path.join(__dirname, "..", "..", "config.json");
module.exports = {
  config: {
    name: "setrankup",
    version: "1.2",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 0,
    role: 1,
    category: "owner",
    guide: "{pn} text <message> | {pn} reset"
  },
  onStart: async ({ bot, message, args, config }) => {
    config.rankupMessages ||= {};
    const id = String(message.chat.id);
    const action = String(args[0] || "").toLowerCase();
    if (action === "reset") {
      delete config.rankupMessages[id];
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
      return bot.sendMessage(message.chat.id, "✅ Rank-up message reset to default.");
    }
    if (action !== "text" || !args.slice(1).join(" ").trim()) {
      return bot.sendMessage(message.chat.id, "Usage: /setrankup text <message> OR /setrankup reset\nPlaceholders: {userName}, {level}, {oldLevel}");
    }
    config.rankupMessages[id] = args.slice(1).join(" ").slice(0, 1000);
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
    return bot.sendMessage(message.chat.id, "✅ Rank-up message saved.");
  }
};
