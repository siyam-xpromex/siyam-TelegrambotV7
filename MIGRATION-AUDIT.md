# Telegram Migration Audit

Last audited: 2026-12-01
Source: `siyam-xpromex/siyam_x` (`main`)
Destination: `siyam-xpromex/siyam-TelegrambotV7` (`telegram-port-v1`)

## Current verified inventory

- 92 editable Telegram command modules are present in `scripts/cmds/`.
- 89 of the source JavaScript commands are recorded as Telegram ports.
- 86 source JavaScript commands remain pending migration.
- 21 source commands are intentionally excluded for Facebook-only behavior, unsupported Telegram capabilities, unsafe bulk behavior, or adult/abusive content.
- 7 Telegram event modules are loaded from `scripts/events/`; the example module is intentionally not loaded.
- 14 source command assets are not copied because the related source commands are not ported or the Telegram modules do not use those assets.
- All 92 destination command modules were checked for unresolved static relative `require()` imports; none were found.
- Destination command/runtime JavaScript was checked for Facebook Graph URLs, Messenger URLs, FCA/appstate references, and Facebook cookie/token patterns; none were found in the scanned files.

## Source root components and their Telegram disposition

| Source item | Telegram disposition |
|---|---|
| `Goat.js` | Replaced by Telegram-native `index.js` |
| `bot/login/` | Not copied; Telegram uses BotFather token, not Facebook login cookies |
| `fb-chat-api/` | Not copied; replaced by `node-telegram-bot-api` |
| `fb_dtsg_data.json`, `account.txt` | Not copied; authentication/private data must never be migrated |
| `config.json` | Not committed; create locally from `config.example.json` |
| `configCommands.json` | Command metadata is stored in each editable command module |
| `dashboard/` | Not migrated; the original dashboard is coupled to Facebook login/session flows. A Telegram admin web dashboard is a separate unfinished feature |
| `database/` | Replaced by runtime-created JSON stores in `database/users.json` and `database/threads.json`; legacy SQL/Mongo data is not automatically imported |
| `func/`, `utils.js` | Replaced in part by `bot/legacyContext.js` and `bot/runtimeGlobals.js`; unsupported FCA operations fail or are not implemented |
| `languages/` | Not copied as a legacy loader; module-level `langs` dictionaries are supported by the Telegram runtime |
| `logger/` | Replaced by console logging and Telegram membership logging in `scripts/events/botLogger.js` |
| `restoreBackup.js` | Not copied; owner-only `backupdata` exports a token-redacted JSON backup. Automated restore is not implemented |
| `update.js`, `updater.js` | Not copied; remote self-update/code execution is intentionally excluded |
| `versions.json` | Not required by the Telegram runtime |
| `STEP_INSTALL.md` | Setup instructions are in `README.md` and `DOCS.md` |
| `replit.md`, `replit.nix` | Platform-specific files; deployment is documented for Docker/worker hosting |
| `package-lock.json` | Not committed yet; install resolves dependencies from `package.json` |

## Runtime support added during audit

- Telegram membership updates are dispatched to both event modules and command `onEvent` handlers.
- Ordinary incoming messages are dispatched to command `onChat`, `handleEvent`, and `onEvent` hooks.
- Command handlers receive Telegram-aware `role`, `getLang`, and `envCommands` values.
- JSON stores support dotted-field reads and writes.
- The help callback prefix placeholder was corrected.
- The `/bin` and `/cl` source-sharing commands use authenticated GitHub Gists through `GITHUB_TOKEN`, replacing opaque third-party upload endpoints.
- `scripts/check.js` checks JavaScript syntax, static relative imports, JSON validity, required runtime files, and manifest counts.
- A GitHub Actions workflow was added to run `npm run check` on pushes and pull requests.

## Still unfinished

The project is **not complete** while 86 source commands remain pending, 21 commands are intentionally excluded, the Telegram admin dashboard is not implemented, and no successful CI or live Telegram test has been verified in this audit. The migration manifest is the file-by-file source of truth: `MIGRATION-MANIFEST.json`.

A live Telegram test also requires the owner to provide a BotFather token and configure the bot's owner ID and group permissions locally. Do not put those secrets in GitHub.
