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
  polling: config.settings?.polling !== false
});
const commands = loadCommands(path.join(root, "scripts", "cmds"));
const events = loadEvents(path.join(root, "scripts", "events"));
const context = { bot, config, commands, events };

function parseCommand(text) {
  const prefix = config.prefix || "/";
  if (!text || !text.startsWith(prefix)) return null;
  const parts = text.slice(prefix.length).trim().split(/\s+/);
  const first = (parts.shift() || "").split("@")[0].toLowerCase();
  if (!first) return null;
  const command = commands.get(first) ||
    [...new Set(commands.values())].find(item =>
      (item.config.aliases || []).some(alias => String(alias).toLowerCase() === first)
    );
  return command ? { command, args: parts, commandName: first, prefix } : null;
}

bot.on("message", async message => {
  try {
    for (const event of events) {
      if (typeof event.onStart === "function") {
        await event.onStart({ ...context, message });
      }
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

console.log(`Telegram bot started | commands: ${new Set(commands.values()).size} | events: ${events.length}`);

async function shutdown(signal) {
  console.log(`\n${signal} received; stopping Telegram polling...`);
  try { await bot.stopPolling(); } catch (error) {
    console.error("[SHUTDOWN]", error.message);
  }
  process.exit(0);
}
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
