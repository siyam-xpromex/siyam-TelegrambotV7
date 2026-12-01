/**
 * SIYAM Telegram Bot V7 — Telegram runtime entry point.
 * Commands and events remain editable JavaScript files.
 */
const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");
const loadCommands = require("./bot/loadCommands");
const loadEvents = require("./bot/loadEvents");
const access = require("./bot/access");
const { installCommonButtons } = require("./bot/inlineButtons");
const { handleVideoCallback } = require("./bot/videoPager");
const { handleAudioCallback } = require("./bot/audioPager");
const { makeLegacyContext } = require("./bot/legacyContext");
const { initializeGlobals } = require("./bot/runtimeGlobals");

const root = __dirname;
const configPath = path.join(root, "config.json");
const exampleConfigPath = path.join(root, "config.example.json");
let config;
try {
  config = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : JSON.parse(fs.readFileSync(exampleConfigPath, "utf8"));
} catch (error) {
  console.error("Configuration could not be loaded. Copy config.example.json to config.json.", error.message);
  process.exit(1);
}
if (process.env.TELEGRAM_OWNER_ID) config.ownerId = process.env.TELEGRAM_OWNER_ID;
if (process.env.TELEGRAM_ADMIN_IDS) config.adminIds = process.env.TELEGRAM_ADMIN_IDS.split(",").map(value => value.trim()).filter(Boolean);
if (process.env.TELEGRAM_BOT_USERNAME) config.botUsername = process.env.TELEGRAM_BOT_USERNAME.replace(/^@/, "");
if (process.env.TELEGRAM_OWNER_USERNAME) config.ownerUsername = process.env.TELEGRAM_OWNER_USERNAME.replace(/^@/, "");
if (process.env.TELEGRAM_PREFIX) config.prefix = process.env.TELEGRAM_PREFIX;
if (process.env.TELEGRAM_EVENT_LOG_CHAT_ID) config.eventLogChatId = process.env.TELEGRAM_EVENT_LOG_CHAT_ID;
const token = process.env.TELEGRAM_BOT_TOKEN || config.telegramToken;
if (!token || /এখানে|PUT_|YOUR_/i.test(token)) {
  console.error("config.json-এর telegramToken-এ BotFather token বসান অথবা TELEGRAM_BOT_TOKEN environment variable দিন।");
  process.exit(1);
}

const bot = new TelegramBot(token, {
  polling: config.settings?.polling === false ? false : {
    params: { allowed_updates: ["message", "my_chat_member", "chat_member", "callback_query", "message_reaction"] }
  }
});
installCommonButtons(bot, config);

const stores = initializeGlobals(root, config);
const commands = loadCommands(path.join(root, "scripts", "cmds"));
const events = loadEvents(path.join(root, "scripts", "events"));
global.GoatBot.commands = commands;
global.GoatBot.events = events;

const context = {
  bot, config, commands, events,
  usersData: stores.usersData,
  threadsData: stores.threadsData,
  getPrefix: () => config.prefix || "/",
  getLang: (key, ...args) => {
    let value = String(key);
    for (let i = 0; i < args.length; i++) value = value.replace(new RegExp("%" + (i + 1), "g"), String(args[i]));
    return value;
  }
};

function makeGetLang(mod) {
  return (key, ...args) => {
    const language = config.language || "en";
    let value = mod?.langs?.[language]?.[key] ?? mod?.langs?.en?.[key] ?? key;
    value = String(value);
    return value.replace(/%(\d+)/g, (_, number) => String(args[Number(number) - 1] ?? ""));
  };
}

async function resolveRole(userId, chatId) {
  const id = String(userId ?? "");
  if (id && id === String(config.ownerId ?? "")) return 2;
  if ((config.adminIds || []).map(String).includes(id)) return 1;
  if (chatId != null && Number(chatId) < 0 && id) {
    try {
      const member = await bot.getChatMember(chatId, Number(id));
      if (["administrator", "creator"].includes(member.status)) return 1;
    } catch {}
  }
  return 0;
}

function parseCommand(text) {
  const configuredPrefix = config.prefix || "/";
  if (!text) return null;
  const prefix = text.startsWith(configuredPrefix) ? configuredPrefix : text.startsWith("/") ? "/" : null;
  if (!prefix) return null;
  const parts = text.slice(prefix.length).trim().split(/\s+/);
  const first = (parts.shift() || "").split("@")[0].toLowerCase();
  if (!first) return null;
  const customTarget = config.customAliases?.[first];
  const command = commands.get(first) || (customTarget ? commands.get(String(customTarget).toLowerCase()) : null) ||
    [...new Set(commands.values())].find(item =>
      (item.config.aliases || []).some(alias => String(alias).toLowerCase() === first)
    );
  return command ? { command, args: parts, commandName: first, prefix } : null;
}

async function dispatchEvent(event, message = null) {
  const baseMessage = message || {
    chat: event.chat,
    from: event.from || event.user || { id: 0, is_bot: true },
    message_id: event.message?.message_id || 0,
    text: ""
  };
  const legacy = makeLegacyContext(bot, config, baseMessage, { commands });
  for (const mod of events) {
    if (typeof mod.onStart !== "function") continue;
    try {
      await mod.onStart({
        ...context, ...legacy, event, message: legacy.message, rawMessage: message,
        getLang: makeGetLang(mod),
        role: await resolveRole(event.user?.id ?? event.from?.id, event.chat?.id)
      });
    } catch (error) {
      console.error("[EVENT:" + (mod.config?.name || "unknown") + "]", error);
    }
  }

  const commandEvent = {
    ...legacy.event,
    ...event,
    type: event.type || legacy.event.type,
    threadID: String(event.chat?.id ?? legacy.event.threadID),
    senderID: String(event.user?.id ?? event.from?.id ?? legacy.event.senderID ?? ""),
    messageID: String(event.message?.message_id ?? legacy.event.messageID ?? ""),
    body: event.message?.text ?? event.message?.caption ?? legacy.event.body ?? "",
    mentions: legacy.event.mentions || {},
    messageReply: legacy.event.messageReply || null
  };
  for (const command of new Set(commands.values())) {
    if (typeof command.onEvent !== "function") continue;
    try {
      await command.onEvent({
        ...context,
        ...legacy,
        event: commandEvent,
        message: legacy.message,
        rawMessage: message,
        getLang: makeGetLang(command),
        role: await resolveRole(commandEvent.senderID, commandEvent.threadID),
        envCommands: { [command.config.name]: command.config.envConfig || {} }
      });
    } catch (error) {
      console.error("[COMMAND_EVENT:" + (command.config?.name || "unknown") + "]", error);
    }
  }
}

async function dispatchChat(message) {
  if (!message.from || message.from.is_bot) return;
  const legacy = makeLegacyContext(bot, config, message, { commands });
  for (const command of new Set(commands.values())) {
    if (typeof command.onChat !== "function" && typeof command.handleEvent !== "function" && typeof command.onEvent !== "function") continue;
    try {
      const payload = {
        ...context, ...legacy, event: legacy.event, message: legacy.message, rawMessage: message, commandName: command.config.name,
        getLang: makeGetLang(command),
        role: await resolveRole(message.from.id, message.chat.id),
        envCommands: { [command.config.name]: command.config.envConfig || {} }
      };
      if (typeof command.onChat === "function") await command.onChat(payload);
      if (typeof command.handleEvent === "function") await command.handleEvent(payload);
      if (typeof command.onEvent === "function") await command.onEvent(payload);
    } catch (error) {
      console.error("[CHAT:" + (command.config?.name || "unknown") + "]", error);
    }
  }
}

bot.on("message", async message => {
  try {
    await dispatchChat(message);
    const repliedId = message.reply_to_message?.message_id;
    const replyRecord = repliedId != null
      ? (global.GoatBot.onReply.get(String(repliedId)) || global.GoatBot.onReply.get(repliedId))
      : null;
    if (replyRecord) {
      const replyCommand = [...new Set(commands.values())].find(item => item.config.name === replyRecord.commandName);
      if (replyCommand?.onReply) {
        const legacyReply = makeLegacyContext(bot, config, message, { commands });
        await replyCommand.onReply({
          ...context, ...legacyReply,
          message: legacyReply.message,
          event: legacyReply.event,
          Reply: replyRecord,
          commandName: replyRecord.commandName,
          rawMessage: message,
          getLang: makeGetLang(replyCommand),
          role: await resolveRole(message.from?.id, message.chat?.id),
          envCommands: { [replyCommand.config.name]: replyCommand.config.envConfig || {} }
        });
      }
    }
    if (Array.isArray(message.new_chat_members)) {
      for (const user of message.new_chat_members) {
        await dispatchEvent({ type: "new_chat_members", chat: message.chat, user, addedBy: message.from?.first_name, message }, message);
      }
    }
    if (message.left_chat_member) {
      await dispatchEvent({ type: "left_chat_member", chat: message.chat, user: message.left_chat_member, message }, message);
    }
    const parsed = parseCommand(message.text || message.caption);
    if (!parsed) return;
    const verdict = await access.check(message, parsed.command.config, config, bot);
    if (!verdict.ok) {
      await bot.sendMessage(message.chat.id, verdict.message);
      return;
    }
    const legacy = makeLegacyContext(bot, config, message, { ...parsed, commands });
    await parsed.command.onStart({
      ...context, ...legacy,
      message: legacy.message,
      event: legacy.event,
      rawMessage: message,
      args: parsed.args,
      commandName: parsed.commandName,
      prefix: parsed.prefix,
      role: verdict.role ?? await resolveRole(message.from.id, message.chat.id),
      getLang: makeGetLang(parsed.command),
      envCommands: { [parsed.command.config.name]: parsed.command.config.envConfig || {} }
    });
  } catch (error) {
    console.error("[MESSAGE_HANDLER]", error);
  }
});

bot.on("message_reaction", async update => {
  try {
    const record = global.GoatBot.onReaction.get(String(update.message_id)) || global.GoatBot.onReaction.get(update.message_id);
    if (!record) return;
    const command = [...new Set(commands.values())].find(item => item.config.name === record.commandName);
    if (!command?.onReaction || !update.user) return;
    const synthetic = {
      chat: update.chat,
      from: update.user,
      message_id: update.message_id,
      text: ""
    };
    const legacyReaction = makeLegacyContext(bot, config, synthetic, { commands });
    const isOwner = String(update.user.id) === String(config.ownerId || "");
    const isAdmin = (config.adminIds || []).map(String).includes(String(update.user.id));
    await command.onReaction({
      ...context, ...legacyReaction,
      message: legacyReaction.message,
      event: {
        type: "message_reaction",
        threadID: String(update.chat.id),
        messageID: String(update.message_id),
        userID: String(update.user.id),
        reaction: update.new_reaction
      },
      Reaction: record,
      commandName: record.commandName,
      role: isOwner ? 2 : isAdmin ? 1 : 0,
      getLang: makeGetLang(command)
    });
  } catch (error) {
    console.error("[MESSAGE_REACTION]", error);
  }
});

bot.on("callback_query", async query => {
  try {
    let handled = await handleVideoCallback(bot, query);
    if (!handled) handled = await handleAudioCallback(bot, query);
    if (!handled && String(query.data || "").startsWith("help:")) {
      const help = [...new Set(commands.values())].find(item => item.config.name === "help");
      if (help?.onCallback) handled = await help.onCallback({ ...context, query });
    }
    if (!handled) await bot.answerCallbackQuery(query.id);
  } catch (error) {
    console.error("[CALLBACK_QUERY]", error);
    try { await bot.answerCallbackQuery(query.id, { text: "Action failed." }); } catch {}
  }
});

for (const eventName of ["my_chat_member", "chat_member"]) {
  bot.on(eventName, update => {
    dispatchEvent({
      type: eventName,
      chat: update.chat,
      from: update.from,
      old_chat_member: update.old_chat_member,
      new_chat_member: update.new_chat_member,
      user: update.new_chat_member?.user
    }).catch(error => console.error("[" + eventName.toUpperCase() + "]", error));
  });
}

bot.on("polling_error", error => console.error("[TELEGRAM_POLLING]", error.message));
bot.on("webhook_error", error => console.error("[TELEGRAM_WEBHOOK]", error.message));

const nativeCommands = [...new Set(commands.values())]
  .filter(item => item.config.name && /^[a-z0-9_]{1,32}$/i.test(item.config.name))
  .map(item => ({
    command: item.config.name.toLowerCase(),
    description: String(
      (typeof item.config.shortDescription === "string" ? item.config.shortDescription : item.config.shortDescription?.en || item.config.shortDescription?.bn) ||
      item.config.description?.en || item.config.description?.bn || item.config.description || item.config.name
    ).slice(0, 256)
  }))
  .slice(0, 100);
if (nativeCommands.length) bot.setMyCommands(nativeCommands).catch(error => console.error("[SET_COMMANDS]", error.message));

bot.getMe().then(me => {
  bot.__identity = me;
  console.log("Telegram bot started as @" + me.username + " | commands: " + new Set(commands.values()).size + " | events: " + events.length);
}).catch(error => console.error("[BOT_IDENTITY]", error.message));

async function shutdown(signal) {
  console.log("\\n" + signal + " received; stopping Telegram polling...");
  try { await bot.stopPolling(); }
  catch (error) { console.error("[SHUTDOWN]", error.message); }
  process.exit(0);
}
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
