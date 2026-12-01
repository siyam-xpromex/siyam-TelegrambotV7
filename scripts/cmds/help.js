module.exports = {
  config: {
    name: "help",
    aliases: ["commands"],
    version: "6.3",
    author: "EryXenX",
    shortDescription: "Show all commands",
    longDescription: "Show all commands in clean UI",
    category: "system",
    guide: "{pn}help [command name]"
  },

  onStart: async function ({ bot, message, args, prefix, commands, config }) {
    const unique = [...new Set(commands.values())];
    const byName = new Map();
    for (const cmd of unique) {
      byName.set(String(cmd.config.name).toLowerCase(), cmd);
      for (const alias of cmd.config.aliases || []) byName.set(String(alias).toLowerCase(), cmd);
    }
    if (args[0]) {
      const cmd = byName.get(String(args[0]).toLowerCase());
      if (!cmd) return bot.sendMessage(message.chat.id,
        `❌ Command "${args[0]}" not found.\n➤ Try ${prefix}help to see the full list.`);
      const guide = typeof cmd.config.guide === "string"
        ? cmd.config.guide.replace(/\{pn\}/g, prefix + cmd.config.name)
        : (cmd.config.guide?.en || cmd.config.guide?.bn || cmd.config.name);
      const description = cmd.config.longDescription || cmd.config.shortDescription ||
        cmd.config.description?.en || cmd.config.description?.bn || "No description";
      const text = `┏━━━━━━━━━━━━━┓
 🧩 𝐂𝐌𝐃 𝐈𝐍𝐅𝐎
┗━━━━━━━━━━━━━┛
 ✦ Name     : ${cmd.config.name}
 ✦ Aliases  : ${cmd.config.aliases?.join(", ") || "None"}
 ✦ Category : ${cmd.config.category || "Others"}
 ✦ Version  : v${cmd.config.version || "1.0"}
 ✦ Author   : ${cmd.config.author || "Unknown"}
 ✦ Usage    : ${guide}
━━━━━━━━━━━━━━━
 📝 ${description}`;
      return bot.sendMessage(message.chat.id, text);
    }

    const categories = {};
    for (const cmd of unique) {
      const category = String(cmd.config.category || "others").toLowerCase();
      (categories[category] ||= []).push(cmd);
    }
    const categoryNames = Object.keys(categories).sort();
    const keyboard = [];
    for (let i = 0; i < categoryNames.length; i += 2) {
      keyboard.push(categoryNames.slice(i, i + 2).map(category => ({
        text: `${({ system:"⚙️", economy:"💰", moderation:"🛡️", fun:"🎮", utility:"🧰" })[category] || "📁"} ${category.toUpperCase()} · ${categories[category].length}`,
        callback_data: `help:cat:${category}`
      })));
    }
    const common = require("../../bot/inlineButtons").commonKeyboard(config);
    if (common) keyboard.push(...common.inline_keyboard);
    const lines = categoryNames.map(category =>
      `\n📂 『 ${category.toUpperCase()} 』 · ${categories[category].length}\n` +
      categories[category].map(cmd => `   ➥ ${cmd.config.name}`).join("\n")
    ).join("\n");
    const text = `┏━━━━━━━━━━━━━┓
 📜 𝐂𝐌𝐃 𝐇𝐔𝐁
┗━━━━━━━━━━━━━┛
 🔧 Prefix: ${prefix} | 📊 ${unique.length} commands
━━━━━━━━━━━━━━━
${lines}
━━━━━━━━━━━━━━━
✨ ${prefix}help <command>`;
    return bot.sendMessage(message.chat.id, text, {
      reply_markup: keyboard.length ? { inline_keyboard: keyboard } : undefined
    });
  },

  onCallback: async function ({ bot, query, commands, config }) {
    const data = String(query.data || "");
    if (!data.startsWith("help:cat:")) return false;
    if (data.startsWith("help:cmd:")) {
      const name = data.slice("help:cmd:".length).toLowerCase();
      const cmd = [...new Set(commands.values())].find(item =>
        String(item.config.name).toLowerCase() === name
      );
      if (!cmd) {
        await bot.answerCallbackQuery(query.id, { text: "Command not found." });
        return true;
      }
      const guide = typeof cmd.config.guide === "string"
        ? cmd.config.guide.replace(/\\{pn\\}/g, "/" + cmd.config.name)
        : (cmd.config.guide?.en || cmd.config.guide?.bn || cmd.config.name);
      const description = cmd.config.longDescription || cmd.config.shortDescription ||
        cmd.config.description?.en || cmd.config.description?.bn || "No description";
      const text = `🧩 ${cmd.config.name.toUpperCase()}\\n━━━━━━━━━━━━━━━\\nAliases: ${cmd.config.aliases?.join(", ") || "None"}\\nCategory: ${cmd.config.category || "Others"}\\nVersion: ${cmd.config.version || "1.0"}\\nAuthor: ${cmd.config.author || "Unknown"}\\nUsage: ${guide}\\n\\n${description}`;
      await bot.editMessageText(text, { chat_id: query.message.chat.id, message_id: query.message.message_id });
      await bot.answerCallbackQuery(query.id);
      return true;
    }
    const category = data.slice("help:cat:".length);
    const list = [...new Set(commands.values())].filter(cmd =>
      String(cmd.config.category || "others").toLowerCase() === category
    );
    const text = `📂 『 ${category.toUpperCase()} 』\n━━━━━━━━━━━━━━━\n` +
      list.map(cmd => `➥ ${cmd.config.name} — ${cmd.config.shortDescription || cmd.config.longDescription || "No description"}`).join("\n") +
      `\n━━━━━━━━━━━━━━━\nUse /help <command> for details.`;
    const rows = [];
    for (let i = 0; i < list.length; i += 2) {
      rows.push(list.slice(i, i + 2).map(cmd => ({
        text: cmd.config.name,
        callback_data: `help:cmd:${cmd.config.name}`
      })));
    }
    const common = require("../../bot/inlineButtons").commonKeyboard(config);
    if (common) rows.push(...common.inline_keyboard);
    await bot.editMessageText(text, {
      chat_id: query.message.chat.id,
      message_id: query.message.message_id,
      reply_markup: { inline_keyboard: rows }
    });
    await bot.answerCallbackQuery(query.id);
    return true;
  }
};
