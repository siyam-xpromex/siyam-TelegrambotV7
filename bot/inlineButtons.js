/**
 * Shared Telegram inline buttons and video pagination.
 * Usernames are read from config.json; do not include the leading @.
 */
function username(value) {
  return String(value || "").trim().replace(/^@/, "");
}

function commonKeyboard(config = {}) {
  const rows = [];
  const owner = username(config.ownerUsername);
  const bot = username(config.botUsername);
  const row = [];
  if (owner && !owner.includes("এখানে")) {
    row.push({ text: "👑 Contact Owner", url: `https://t.me/${owner}` });
  }
  if (bot && !bot.includes("এখানে")) {
    row.push({ text: "➕ Add Bot to Group", url: `https://t.me/${bot}?startgroup=true` });
  }
  if (row.length) rows.push(row);
  return rows.length ? { inline_keyboard: rows } : null;
}

function mergeKeyboard(existing, config) {
  const common = commonKeyboard(config);
  if (!common) return existing;
  if (!existing) return common;
  const rows = Array.isArray(existing.inline_keyboard)
    ? existing.inline_keyboard.map(row => row.slice())
    : [];
  rows.push(...common.inline_keyboard);
  return { ...existing, inline_keyboard: rows };
}

function installCommonButtons(bot, config) {
  for (const method of ["sendMessage", "sendPhoto", "sendVideo", "sendAnimation", "sendAudio", "sendDocument"]) {
    if (typeof bot[method] !== "function") continue;
    const original = bot[method].bind(bot);
    bot[method] = (...args) => {
      const optionsIndex = method === "sendMessage" ? 2 : 2;
      const options = { ...(args[optionsIndex] || {}) };
      options.reply_markup = mergeKeyboard(options.reply_markup, config);
      if (options.reply_markup) args[optionsIndex] = options;
      return original(...args);
    };
  }
}

module.exports = { commonKeyboard, mergeKeyboard, installCommonButtons };
