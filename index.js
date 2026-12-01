/**
 * SIYAM Telegram Bot V7 — Telegram runtime entry point.
 * Command/event modules remain ordinary editable JavaScript files.
 */
const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");
const loadCommands = require("./bot/loadCommands");
const loadEvents = require("./bot/loadEvents");
const access = require("./bot/access");
const { installCommonButtons } = require("./bot/inlineButtons");
const { handleVideoCallback } = require("./bot/videoPager");
const { makeLegacyContext } = require("./bot/legacyContext");
const { initializeGlobals } = require("./bot/runtimeGlobals");

const root = __dirname;
const configPath = path.join(root, "config.json");
if (!fs.existsSync(configPath)) {
  console.error("config.json পাওয়া যায়নি। config.example.json কপি করে config.json তৈরি করুন।");
  process.exit(1);
}

const config = require(configPath);
const token = process.env.TELEGRAM_BOT_TOKEN || config.telegramToken;
if (!token || /এখানে|PUT_|YOUR_/i.test(token)) {
  console.error("config.json-এর telegramToken-এ BotFather-এর Telegram token বসান অথবা TELEGRAM_BOT_TOKEN environment variable দিন।");
  process.exit(1);
}

const bot = new TelegramBot(token, {
  polling: config.settings?.polling === false ? false : {
    params: { allowed_updates: ["message", "my_chat_member", "chat_member", "callback_query"] }
  }
});
installCommonButtons(bot, config);

const commands = loadCommands(path.join(root, "scripts", "cmds"));
const events = loadEvents(path.join(root, "scripts", "events"));
const context = { bot, config, commands, events };

function parseCommand(text) {
  const prefix = config.prefix || "/";
  if (!text || !text.startsWith(prefix)) return null;
  const parts = text.slice(prefix.length).trim().split(/\\s+/);
  const first = (parts.shift() || "").split("@")[0].toLowerCase();
  if (!first) return null;
  const command = commands.get(first) ||
    [...new Set(commands.values())].find(item =>
      (item.config.aliases || []).some(alias => String(alias).toLowerCase() === first)
    );
  return command ? { command, args: parts, commandName: first, prefix } : null;
}

async function dispatchEvent(event, message = null) {
  for (const module of events) {
    if (typeof module.onStart !== "function") continue;
    try {
      await module.onStart({ ...context, ...legacy, message: legacy.message, event, rawMessage: message });
    } catch (error) {
      console.error(`[EVENT:${module.config?.name || "unknown"}]`, error);
    }
  }
}

async function dispatchChat(message) {
  if (!message.from || message.from.is_bot) return;
  for (const command of new Set(commands.values())) {
    if (typeof command.onChat !== "function") continue;
    try {
      const legacy = makeLegacyContext(bot, config, message, { commands });\n      await command.onChat({ ...context, ...legacy, message: legacy.message, event: legacy.event, rawMessage: message });
    } catch (error) {
      console.error(`[CHAT:${command.config?.name || "unknown"}]`, error);
    }
  }
}

bot.on("message", async message => {
  try {
    await dispatchChat(message);
    if (Array.isArray(message.new_chat_members)) {
      for (const user of message.new_chat_members) {
        await dispatchEvent({ type: "new_chat_members", chat: message.chat, user, addedBy: message.from?.first_name, message }, message);
      }
    }
    if (message.left_chat_member) {
      await dispatchEvent({ type: "left_chat_member", chat: message.chat, user: message.left_chat_member, message }, message);
    }
    const parsed = parseCommand(message.text);
    if (!parsed) return;
    const verdict = access.check(message, parsed.command.config, config);
    if (!verdict.ok) {
      await bot.sendMessage(message.chat.id, verdict.message);
      return;
    }
    await parsed.command.onStart({
      ...context,
      message,
      args: parsed.args,
      commandName: parsed.commandName,
      prefix: parsed.prefix
    });
  } catch (error) {
    console.error("[MESSAGE_HANDLER]", error);
  }
});

bot.on("callback_query", async query => {
  try {
    let handled = await handleVideoCallback(bot, query);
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

bot.on("my_chat_member", update => {
  dispatchEvent({
    type: "my_chat_member",
    chat: update.chat,
    from: update.from,
    old_chat_member: update.old_chat_member,
    new_chat_member: update.new_chat_member,
    user: update.new_chat_member?.user
  }).catch(error => console.error("[MY_CHAT_MEMBER]", error));
});

bot.on("chat_member", update => {
  dispatchEvent({
    type: "chat_member",
    chat: update.chat,
    from: update.from,
    old_chat_member: update.old_chat_member,
    new_chat_member: update.new_chat_member,
    user: update.new_chat_member?.user
  }).catch(error => console.error("[CHAT_MEMBER]", error));
});

bot.on("polling_error", error => console.error("[TELEGRAM_POLLING]", error.message));
bot.on("webhook_error", error => console.error("[TELEGRAM_WEBHOOK]", error.message));

const nativeCommands = [...new Set(commands.values())]
  .filter(item => item.config.name && /^[a-z0-9_]{1,32}$/i.test(item.config.name))
  .map(item => ({
    command: item.config.name.toLowerCase(),
    description: String(item.config.shortDescription || item.config.description || item.config.name).slice(0, 256)
  }))
  .slice(0, 100);
if (nativeCommands.length) {
  bot.setMyCommands(nativeCommands).catch(error =>
    console.error("[SET_COMMANDS]", error.message)
  );
}

bot.getMe().then(me => {
  bot.__identity = me;
  console.log(`Telegram bot started as @${me.username} | commands: ${new Set(commands.values()).size} | events: ${events.length}`);
}).catch(error => console.error("[BOT_IDENTITY]", error.message));

async function shutdown(signal) {
  console.log(`\\n${signal} received; stopping Telegram polling...`);
  try { await bot.stopPolling(); } catch (error) {
    console.error("[SHUTDOWN]", error.message);
  }
  process.exit(0);
}
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
