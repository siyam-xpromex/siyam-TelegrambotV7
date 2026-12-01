const fs = require("fs");
const path = require("path");
const dataPath = path.join(__dirname, "cache", "custom_data.json");

function loadData() {
  try { return JSON.parse(fs.readFileSync(dataPath, "utf8")); }
  catch { return {}; }
}
function saveData(data) {
  fs.mkdirSync(path.dirname(dataPath), { recursive: true });
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), "utf8");
}
let customWords = loadData();

module.exports = {
  config: {
    name: "addreply",
    aliases: ["ar", "কথা", "reply", "add", "টিচ"],
    version: "2.8",
    author: "𝆠፝𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 3,
    role: 0,
    description: { bn: "নিজের মতো কাস্টম কথা ও অটো রিপ্লাই সেট করুন" },
    category: "tool",
    guide: { bn: "addreply add <keyword> - <reply>\naddreply del <keyword>\naddreply list\naddreply clear" }
  },
  onStart: async function ({ bot, message, args }) {
    const chatId = message.chat.id;
    const action = String(args[0] || "").toLowerCase();
    if (action === "del") {
      const key = args.slice(1).join(" ").toLowerCase().trim();
      if (!key || !customWords[key]) return bot.sendMessage(chatId, "❌ Keyword not found.");
      delete customWords[key]; saveData(customWords);
      return bot.sendMessage(chatId, `🗑️ Reply deleted: ${key}`);
    }
    if (action === "clear") {
      customWords = {}; saveData(customWords);
      return bot.sendMessage(chatId, "🧹 All custom replies cleared.");
    }
    if (action === "list") {
      const keys = Object.keys(customWords);
      if (!keys.length) return bot.sendMessage(chatId, "📭 No custom replies found.");
      return bot.sendMessage(chatId, "📜 CUSTOM REPLIES\n\n" + keys.map((key,i)=>`${i+1}. ${key} ➜ ${customWords[key]}`).join("\n"));
    }
    const raw = args[0]?.toLowerCase() === "add" ? args.slice(1).join(" ") : args.join(" ");
    const split = raw.indexOf("-");
    if (split < 1 || !raw.slice(split+1).trim()) {
      return bot.sendMessage(chatId, "Usage: /addreply add <keyword> - <reply>\n/addreply del <keyword>\n/addreply list\n/addreply clear");
    }
    const key=raw.slice(0,split).trim().toLowerCase();
    const reply=raw.slice(split+1).trim();
    customWords[key]=reply; saveData(customWords);
    return bot.sendMessage(chatId, `✅ AUTO REPLY ADDED\nKeyword: ${key}\nReply: ${reply}`);
  },
  onChat: async function ({ bot, message }) {
    const text=String(message.text || "").toLowerCase().trim();
    if (!text || text.startsWith("/")) return;
    if (customWords[text]) return bot.sendMessage(message.chat.id, customWords[text], { reply_to_message_id: message.message_id });
    for (const [key,reply] of Object.entries(customWords)) {
      if (key.length>=2 && text.includes(key)) return bot.sendMessage(message.chat.id, reply, { reply_to_message_id: message.message_id });
    }
  }
};
