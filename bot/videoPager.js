/**
 * Sends videos as separate messages. Each Next click sends the next video
 * without deleting or editing earlier messages.
 */
const pages = new Map();
let sequence = 0;

function makeItems(items) {
  return (Array.isArray(items) ? items : []).filter(item => item && item.video);
}

async function sendVideoPage({ bot, chatId, userId, items, caption, config, stateId }) {
  const list = makeItems(items);
  if (!list.length) throw new Error("No valid video items supplied");
  const id = stateId || String(++sequence);
  pages.set(id, { list, index: 0, chatId: String(chatId), userId: String(userId), caption, config });
  return sendAt(bot, id);
}

async function sendAt(bot, id) {
  const state = pages.get(id);
  if (!state) return null;
  const item = state.list[state.index];
  const { commonKeyboard, mergeKeyboard } = require("./inlineButtons");
  const rows = [];
  if (state.index + 1 < state.list.length) {
    rows.push([{ text: "▶️ Next Video", callback_data: `vidnext:${id}` }]);
  }
  const common = commonKeyboard(state.config);
  if (common) rows.push(...common.inline_keyboard);
  const options = {
    caption: String(item.caption || state.caption || "").slice(0, 1024),
    reply_markup: rows.length ? { inline_keyboard: rows } : undefined,
    supports_streaming: true
  };
  return bot.sendVideo(state.chatId, item.video, options);
}

async function handleVideoCallback(bot, query) {
  const data = String(query.data || "");
  if (!data.startsWith("vidnext:")) return false;
  const id = data.slice(8);
  const state = pages.get(id);
  if (!state) {
    await bot.answerCallbackQuery(query.id, { text: "This video list has expired." });
    return true;
  }
  if (String(query.from.id) !== state.userId) {
    await bot.answerCallbackQuery(query.id, { text: "Only the requester can use Next." });
    return true;
  }
  if (String(query.message?.chat?.id) !== state.chatId) {
    await bot.answerCallbackQuery(query.id, { text: "Wrong chat." });
    return true;
  }
  state.index += 1;
  await bot.answerCallbackQuery(query.id, { text: "Loading next video…" });
  await sendAt(bot, id);
  if (state.index + 1 >= state.list.length) pages.delete(id);
  return true;
}

module.exports = { sendVideoPage, handleVideoCallback };
