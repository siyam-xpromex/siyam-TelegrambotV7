# Source-to-Telegram Migration Notes

This document records which major Messenger/FCA subsystems were replaced, retained, or intentionally not copied.

## Telegram replacements

| Source component | Telegram implementation |
|---|---|
| `index.js` FCA event loop | `index.js` Telegram polling dispatcher |
| `bot/login/*` Facebook login/session flow | BotFather token and `TELEGRAM_BOT_TOKEN` |
| `fb-chat-api/` FCA library | `node-telegram-bot-api` |
| `utils.js`, `func/` | `bot/runtimeGlobals.js` and `bot/legacyContext.js` |
| `database/connectDB/*`, user/thread controllers | Lightweight JSON stores in `bot/jsonStore.js` |
| `logger/*` | Console logging plus Telegram event logger |
| Messenger message/reply/reaction objects | Telegram message, reply, callback-query and message-reaction adapters |
| Messenger group events | Telegram `new_chat_members`, `left_chat_member`, `chat_member`, `my_chat_member` updates |

## Components not copied as-is

- `fb-chat-api/`: Facebook-specific protocol implementation; not usable by Telegram.
- `bot/login/`: Facebook cookies, app-state and login-session code; Telegram bots authenticate with a BotFather token.
- `dashboard/`: the original dashboard is tied to Messenger/FCA account sessions. It has not been represented as a working Telegram dashboard.
- Original SQLite/MongoDB models: replaced with JSON stores to keep the Telegram runtime lightweight. Existing SQLite/MongoDB data is not automatically migrated.
- `languages/`: command texts are kept in their command modules; the old GoatBot language loader is not included.
- Facebook avatar/profile, nickname, group-member enumeration, forced-add/rejoin, deleted-message interception, and Messenger inbox operations have no direct Bot API equivalent.
- Remote self-updater and restore scripts are not copied; downloading and executing arbitrary remote code at runtime is unsafe.

## Important Telegram limitations

- A bot cannot force-add a user to a group or force a user to rejoin.
- The Bot API does not provide a full list of all group members to ordinary bots.
- A bot cannot change another member's nickname or read messages deleted before it received them.
- The bot must be a group administrator for member management, group photo/title changes, message deletion, group permissions and some membership updates.
- Bots cannot initiate private messages until the user starts the bot.
- Telegram group message tracking and auto-replies require the bot to receive group messages (disable BotFather privacy mode or make the bot an administrator).

## Verification status

- `npm run check` performs JavaScript syntax checks and a command/event module-load smoke test.
- The current branch contains 114 JavaScript files, including 92 command modules and 8 event JavaScript files.
- A repeatable GitHub Actions workflow is configured to run syntax checks and the module-load smoke test on pushes and pull requests. A green workflow run is required before calling the migration verified.
- A live Telegram API test still requires the user's own BotFather token, owner ID and a test group.
- The latest manifest records 89 source commands as ported, 86 commands still pending, and 21 entries intentionally not ported due to Facebook-only functionality or safety/platform constraints.
- Per-command migration status is tracked in `MIGRATION-MANIFEST.json`.
