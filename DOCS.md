# SIYAM Telegram Bot V7 — Developer Guide

## Runtime

- Node.js 20 or newer
- Telegram Bot API through `node-telegram-bot-api`
- Start with `npm install` then `npm start`
- Run syntax validation with `npm run check`

## Configuration

Copy `config.example.json` to `config.json`.

- `telegramToken`: token from BotFather
- `ownerId`: numeric Telegram user ID of the owner
- `adminIds`: numeric Telegram user IDs of trusted admins
- `botUsername`: bot username without @; used for Add Bot to Group buttons
- `ownerUsername`: owner username without @; used for Contact Owner buttons
- `eventLogChatId`: optional chat ID for membership event logs

Keep real tokens out of Git. Use `TELEGRAM_BOT_TOKEN` as an environment variable in production. The `/bin` and `/cl` Gist commands also require a GitHub personal access token with Gist creation permission in `GITHUB_TOKEN`.

## Command module format

Place editable command modules directly in `scripts/cmds/`. Files ending in `.js` are loaded automatically; example files ending in `.eg.js` are skipped.

```js
module.exports = {
  config: {
    name: "example",
    aliases: ["ex"],
    version: "1.0",
    author: "Original Author",
    role: 0,
    category: "utility",
    guide: "/example"
  },
  onStart: async ({ bot, message, args, config, commands, role, getLang }) => {
    await bot.sendMessage(message.chat.id, "Hello from Telegram!");
  },
  onChat: async ({ bot, message, event }) => {
    // Optional: handle ordinary incoming chat messages.
  },
  onEvent: async ({ bot, message, event }) => {
    // Optional: handle ordinary messages and Telegram membership updates.
  }
};
```

Role levels: 0 = everyone, 1 = configured admins/current Telegram group admins, 2 = owner only. The runtime supplies `role`, module-specific `getLang(key, ...args)`, and `envCommands` to command handlers. Dotted-field reads such as `threadsData.get(chatId, "data.setting")` are supported by the JSON store.

## Telegram event modules

Place event modules in `scripts/events/`. Modules export `config` and `onStart({ bot, config, event })`. Available event types currently include `new_chat_members`, `left_chat_member`, `my_chat_member`, and `chat_member`.

To receive detailed `chat_member` updates, add the bot as an administrator and configure Telegram privacy/permissions as required.

## Inline keyboards

Use Telegram `reply_markup.inline_keyboard`. Shared Owner and Add Bot to Group buttons are supplied by `bot/inlineButtons.js`. Video pagination helper is in `bot/videoPager.js`; each Next click sends a new video message and leaves earlier videos in place.

## Important platform differences

Messenger thread IDs, FCA callbacks, message unsend, reaction APIs, Facebook profile lookups, and account-cookie/session features do not have direct Telegram equivalents. Such features must be redesigned around Telegram Bot API permissions and supported methods; do not reuse Facebook session credentials or private account cookies.

## Security

- Never commit bot tokens, session files, cookies, database credentials, or private user data.
- Give the bot only the group permissions it needs.
- Ban, delete-message, and member-management commands require appropriate administrator permissions.
- Telegram bots cannot initiate private chats with users who have never started the bot.
