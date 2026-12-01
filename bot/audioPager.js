const axios = require("axios");
const { commonKeyboard } = require("./inlineButtons");
const pages = new Map();
let sequence = 0;

async function sendAt(bot, id) {
  const state = pages.get(id);
  if (!state) throw new Error("Audio page expired.");
  const item = state.items[state.index];
  const rows = [];
  if (state.index + 1 < state.items.length) rows.push([{ text: "▶️ Next Audio", callback_data: "audnext:" + id }]);
  const common = commonKeyboard(state.config);
  if (common) rows.push(...common.inline_keyboard);
  const options = { title: item.title || "Audio", performer: item.performer || "SIYAM Telegram Bot", caption: item.caption || "", reply_markup: rows.length ? { inline_keyboard: rows } : undefined };
  try {
    return await bot.sendAudio(state.chatId, item.audio, options);
  } catch (error) {
    const response = await axios.get(item.audio, { responseType: "stream", timeout: 30000, maxRedirects: 5 });
    return bot.sendAudio(state.chatId, response.data, options);
  }
}
async function sendAudioPage({ bot, chatId, userId, items, config }) {
  const now = Date.now();
  for (const [key,state] of pages) if (now - Number(state.lastUsed || state.createdAt || 0) > 30*60*1000) pages.delete(key);
  while (pages.size >= 500) pages.delete(pages.keys().next().value);
  const id = String(++sequence);
  pages.set(id, { chatId: String(chatId), userId: String(userId), items, index: 0, config, createdAt: now, lastUsed: now });
  return sendAt(bot, id);
}
async function handleAudioCallback(bot, query) {
  const data = String(query.data || "");
  if (!data.startsWith("audnext:")) return false;
  const id = data.slice("audnext:".length);
  const state = pages.get(id);
  if (!state) { await bot.answerCallbackQuery(query.id, { text: "This audio list has expired." }); return true; }
  if (String(query.from.id) !== state.userId || String(query.message.chat.id) !== state.chatId) {
    await bot.answerCallbackQuery(query.id, { text: "Only the user who started this list can use Next." });
    return true;
  }
  if (state.index + 1 >= state.items.length) {
    pages.delete(id);
    await bot.answerCallbackQuery(query.id, { text: "No more audio." });
    return true;
  }
  await bot.answerCallbackQuery(query.id, { text: "Loading next audio…" });
  const oldMessage = { chat_id: query.message.chat.id, message_id: query.message.message_id };
  const common = commonKeyboard(state.config) || { inline_keyboard: [] };
  await bot.editMessageReplyMarkup(common, oldMessage).catch(() => null);
  state.index += 1;
  state.lastUsed = Date.now();
  try {
    await sendAt(bot, id);
  } catch (error) {
    state.index -= 1;
    const restore = [[{ text: "▶️ Next Audio", callback_data: "audnext:" + id }], ...(common.inline_keyboard || [])];
    await bot.editMessageReplyMarkup({ inline_keyboard: restore }, oldMessage).catch(() => null);
    throw error;
  }
  if (state.index + 1 >= state.items.length) pages.delete(id);
  return true;
}
module.exports = { sendAudioPage, handleAudioCallback };
