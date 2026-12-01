/**
 * SIYAM Telegram Bot — main entry
 * Author: SIYAM HASAN (project attribution)
 * Editable project files; author field is attribution, not cryptographic protection.
 */
const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");
const loadCommands = require("./bot/loadCommands");
const loadEvents = require("./bot/loadEvents");
const access = require("./bot/access");

const configPath = path.join(__dirname, "config.json");
if (!fs.existsSync(configPath)) {
  console.error("config.json নেই। config.example.json কপি করে config.json তৈরি করুন।");
  process.exit(1);
}
const config = require(configPath);
if (!config.telegramToken || config.telegramToken.includes("এখানে") || config.telegramToken.includes("PUT_")) {
  console.error("config.json-এর telegramToken ঘরে BotFather-এর Telegram token বসান।");
  process.exit(1);
}
const bot = new TelegramBot(config.telegramToken, { polling: true });
const commands = loadCommands(path.join(__dirname, "scripts/cmds"));
const events = loadEvents(path.join(__dirname, "scripts/events"));
const context = { bot, config, commands, events };

bot.on("message", async (msg) => {
  try {
    for (const event of events) if (typeof event.onStart === "function") await event.onStart({ ...context, message: msg });
    if (!msg.text) return;
    const prefix = config.prefix || "/";
    if (!msg.text.startsWith(prefix)) return;
    const [raw, ...args] = msg.text.slice(prefix.length).trim().split(/\s+/);
    const name = (raw || "").toLowerCase();
    const cmd = commands.get(name) || [...commands.values()].find(c => c.config.aliases?.includes(name));
    if (!cmd) return;
    const verdict = access.check(msg, cmd.config, config);
    if (!verdict.ok) return bot.sendMessage(msg.chat.id, verdict.message);
    await cmd.onStart({ ...context, message: msg, args, commandName: name, prefix });
  } catch (err) {
    console.error("[MESSAGE]", err);
  }
});
bot.on("polling_error", e => console.error("[POLLING]", e.message));
console.log("Telegram bot polling started. Loaded", commands.size, "commands and", events.length, "events.");
