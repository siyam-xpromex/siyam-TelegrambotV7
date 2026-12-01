/**
 * Sends videos as separate messages. Each Next click sends the next video
 * without deleting or editing earlier messages.
 */
const axios = require("axios");
const { commonKeyboard } = require("./inlineButtons");
const pages = new Map();
let sequence = 0;

function makeItems(items) {
  return (Array.isArray(items) ? items : []).filter(item => item && item.video);
}

async function sendVideoPage({ bot, chatId, userId, items, caption, config, stateId }) {
  const list = makeItems(items);
  if (!list.length) throw new Error("No valid video items supplied");
  const now = Date.now();
  for (const [key, state] of pages) {
    if (now - Number(state.lastUsed || state.createdAt || 0) > 30 * 60 * 1000) pages.delete(key);
  }
  while (pages.size >= 500) pages.delete(pages.keys().next().value);
  const id = stateId || String(++sequence);
  pages.set(id, { list, index: 0, chatId: String(chatId), userId: String(userId), caption, config, createdAt: now, lastUsed: now });
  return sendAt(bot, id);
}

async function sendAt(bot, id) {
  const state = pages.get(id);
  if (!state) return null;
  const item = state.list[state.index];
  const rows = [];
  if (state.index + 1 < state.list.length) {
    rows.push([{ text: "▶️ Next Video", callback_data: `vidnext:${id}` }]);
  }
  const options = {
    caption: String(item.caption || state.caption || "").slice(0, 1024),
    reply_markup: rows.length ? { inline_keyboard: rows } : undefined,
    supports_streaming: true
  };
  try {
    return await bot.sendVideo(state.chatId, item.video, options);
  } catch (directError) {
    // Some file hosts reject Telegram's remote fetch; stream the media through the bot as a fallback.
    const response = await axios.get(item.video, {
      responseType: "stream",
      timeout: 30000,
      maxRedirects: 5,
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    return bot.sendVideo(state.chatId, response.data, options);
  }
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
  await bot.answerCallbackQuery(query.id, { text: "Loading next video…" });
  const oldMessage = {
    chat_id: query.message.chat.id,
    message_id: query.message.message_id
  };
  const common = commonKeyboard(state.config) || { inline_keyboard: [] };
  // Keep earlier video messages, but remove their one-time Next button.
  await bot.editMessageReplyMarkup(common, oldMessage).catch(() => null);
  state.index += 1;
  state.lastUsed = Date.now();
  try {
    await sendAt(bot, id);
  } catch (error) {
    state.index -= 1;
    const restoreRows = [[{ text: "▶️ Next Video", callback_data: `vidnext:${id}` }], ...(common.inline_keyboard || [])];
    await bot.editMessageReplyMarkup({ inline_keyboard: restoreRows }, oldMessage).catch(() => null);
    throw error;
  }
  if (state.index + 1 >= state.list.length) pages.delete(id);
  return true;
}

module.exports = { sendVideoPage, handleVideoCallback };
