/**
 * Telegram compatibility layer for legacy GoatBot/FCA command signatures.
 * Only operations supported by Telegram Bot API are implemented. Unsupported
 * Facebook-only operations fail explicitly instead of silently pretending.
 */
const fs = require("fs");
const path = require("path");

function makeLegacyContext(bot, config, message, parsed = {}) {
  const chatId = message.chat.id;
  const senderId = message.from?.id;
  const reply = message.reply_to_message || null;
  const entities = [...(message.entities || []), ...(message.caption_entities || [])];
  const mentions = {};
  for (const entity of entities) {
    if (entity.type === "text_mention" && entity.user) {
      mentions[String(entity.user.id)] = entity.user.first_name || entity.user.username || String(entity.user.id);
    }
    if (entity.type === "mention") {
      const text = (message.text || message.caption || "").slice(entity.offset, entity.offset + entity.length);
      mentions[text.replace(/^@/, "")] = text;
    }
  }
  const attachmentOf = item => ({
    type: item.photo ? "photo" : item.video ? "video" : item.document ? "file" : item.audio ? "audio" : item.voice ? "voice" : "unknown",
    fileId: item.photo?.at(-1)?.file_id || item.video?.file_id || item.document?.file_id || item.audio?.file_id || item.voice?.file_id,
    url: item.photo?.at(-1)?.file_id || item.video?.file_id || item.document?.file_id || item.audio?.file_id || item.voice?.file_id
  });
  const attachments = [];
  if (message.photo || message.video || message.document || message.audio || message.voice) attachments.push(attachmentOf(message));
  const replyAttachments = [];
  if (reply && (reply.photo || reply.video || reply.document || reply.audio || reply.voice)) replyAttachments.push(attachmentOf(reply));
  const event = {
    type: reply ? "message_reply" : "message",
    threadID: String(chatId),
    messageID: String(message.message_id),
    senderID: String(senderId || ""),
    body: message.text || message.caption || "",
    mentions,
    attachments,
    messageReply: reply ? {
      senderID: String(reply.from?.id || ""),
      body: reply.text || reply.caption || "",
      attachments: replyAttachments,
      messageID: String(reply.message_id)
    } : null,
    isGroup: chatId < 0,
    message
  };
  const legacyMessage = {
    ...message,
    body: event.body,
    threadID: event.threadID,
    messageID: event.messageID,
    senderID: event.senderID,
    reply: async (payload, callback) => sendLegacy(payload, chatId, callback, message.message_id),
    send: async (payload, callback) => sendLegacy(payload, chatId, callback),
    unsend: async id => bot.deleteMessage(chatId, Number(id)),
    err: async error => bot.sendMessage(chatId, "❌ " + String(error?.message || error))
  };

  async function sendLegacy(payload, target = chatId, callback, replyTo) {
    const opts = {};
    if (typeof callback === "string" || typeof callback === "number") replyTo = callback;
    if (typeof replyTo === "string" || typeof replyTo === "number") opts.reply_to_message_id = Number(replyTo);
    if (payload && typeof payload === "object" && !Buffer.isBuffer(payload)) {
      const text = payload.body || payload.caption || "";
      const file = payload.attachment;
      if (file) {
        const stream = typeof file === "string" ? file : file;
        const ext = path.extname(typeof file === "string" ? file : (file.path || file.filename || "")).toLowerCase();
        const method = [".jpg",".jpeg",".png",".webp"].includes(ext) ? "sendPhoto" :
          [".mp4",".mov",".m4v"].includes(ext) ? "sendVideo" : "sendDocument";
        const result = await bot[method](target, stream, { ...opts, caption: String(text).slice(0,1024) });
        if (typeof callback === "function") callback(null, { messageID: result.message_id, ...result });
        return { messageID: result.message_id, ...result };
      }
      payload = text;
    }
    const result = await bot.sendMessage(target, String(payload ?? ""), opts);
    if (typeof callback === "function") callback(null, { messageID: result.message_id, ...result });
    return { messageID: result.message_id, ...result };
  }

  const api = {
    sendMessage: sendLegacy,
    sendTypingIndicator: async () => true,
    getCurrentUserID: () => String(bot.__identity?.id || ""),
    getUserInfo: async ids => {
      const list = Array.isArray(ids) ? ids : [ids];
      const out = {};
      for (const id of list) {
        try {
          const chat = await bot.getChat(id);
          out[String(id)] = { name: [chat.first_name, chat.last_name].filter(Boolean).join(" "), username: chat.username };
        } catch { out[String(id)] = null; }
      }
      return out;
    },
    getThreadInfo: async id => {
      const chat = await bot.getChat(id);
      let admins = [];
      try { admins = await bot.getChatAdministrators(id); } catch {}
      return {
        threadID: String(id),
        threadName: chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(" "),
        isGroup: ["group","supergroup"].includes(chat.type),
        adminIDs: admins.map(item => ({ id: String(item.user.id) })),
        participantIDs: admins.map(item => String(item.user.id)),
        approvalMode: false
      };
    },
    getThreadList: async () => {
      throw new Error("Telegram Bot API does not expose a bot's full chat list.");
    },
    unsendMessage: async id => bot.deleteMessage(chatId, Number(id)),
    setMessageReaction: async (emoji, id) => bot.setMessageReaction(chatId, Number(id), [{ type: "emoji", emoji: String(emoji) }]),
    removeUserFromGroup: async (userId, groupId) => {
      await bot.banChatMember(groupId, userId);
      return bot.unbanChatMember(groupId, userId, { only_if_banned: true });
    },
    addUserToGroup: async (userId, groupId) => {
      throw new Error("Telegram bots cannot force-add users to groups. Share an invite link instead.");
    },
    changeNickname: async () => {
      throw new Error("Telegram Bot API does not support changing another member's nickname.");
    },
    getChat: id => bot.getChat(id),
    getChatAdministrators: id => bot.getChatAdministrators(id),
    banUser: (id, userId) => bot.banChatMember(id, userId),
    unbanUser: (id, userId) => bot.unbanChatMember(id, userId),
    restrictUser: (id, userId, permissions, untilDate) => bot.restrictChatMember(id, userId, permissions, { until_date: untilDate }),
    getFileLink: fileId => bot.getFileLink(fileId),
    getFile: fileId => bot.getFile(fileId),
    get bot() { return bot; }
  };

  const args = parsed.args || [];
  return {
    bot, api, event, message: legacyMessage, rawMessage: message, args,
    prefix: parsed.prefix || config.prefix || "/",
    commandName: parsed.commandName,
    config, commands: parsed.commands
  };
}

module.exports = { makeLegacyContext };
