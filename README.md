# SIYAM Telegram Bot V7

এই repository হলো মূল Messenger bot project-এর Telegram port। মূল command/event ফাইলগুলোর নাম, folder structure, metadata ও message design ধরে রেখে Messenger-নির্ভর API-কে Telegram API-তে রূপান্তর করার জন্য runtime তৈরি করা হয়েছে।

## বাংলা সেটআপ

1. Node.js 20 বা তার পরের সংস্করণ ইনস্টল করুন।
2. Repository clone/download করুন।
3. Terminal-এ `npm install` চালান।
4. `config.example.json` কপি করে `config.json` নামে রাখুন।
5. `config.json` খুলে:
   - `telegramToken`: এখানে Telegram token বসাও (BotFather থেকে পাওয়া token)।
   - `ownerId`: এখানে নিজের Telegram numeric user ID বসাও।
   - `adminIds`: অতিরিক্ত admin-দের numeric ID যোগ করো।
   - `ownerUsername`: Owner-এর Telegram username বসাও, @ ছাড়া (Contact Owner button)।
   - `botUsername`: নিজের bot username বসাও, @ ছাড়া (Add Bot to Group button)।
   - `eventLogChatId`: চাইলে event log chat ID বসাও।
   - `prefix`: command prefix; default `/`।
6. চালু করতে `npm start` দিন।

Deployment-এ `config.json` ছাড়াও environment variable ব্যবহার করা যায়: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_OWNER_ID`, `TELEGRAM_ADMIN_IDS` (comma-separated), `TELEGRAM_BOT_USERNAME`, `TELEGRAM_OWNER_USERNAME`, `TELEGRAM_PREFIX`, `TELEGRAM_EVENT_LOG_CHAT_ID`। `GITHUB_TOKEN`-এ GitHub Gist permission-সহ token দিলে `/bin` ও `/cl` command Gist তৈরি করতে পারবে। Bot token বা GitHub token কখনো GitHub-এ প্রকাশ করবেন না।

## Root files

- `index.js`: Telegram polling runtime, command/event dispatch ও native bot command registration।
- `config.json`: ব্যক্তিগত runtime configuration; `config.example.json` কপি করে তৈরি করতে হবে। এটি `.gitignore`-এ আছে, তাই token GitHub-এ যাবে না।
- `config.example.json`: নিরাপদ configuration template।
- `package.json`: Node.js dependency ও run scripts।
- `Dockerfile`, `.dockerignore`: Docker deployment।
- `Procfile`: worker-based hosting deployment।
- `main.sh`: Linux shell থেকে start করার helper।
- `Copyright.txt`: project credit ও attribution note।

## Command ও event modules

- `scripts/cmds/`: command modules।
- `scripts/events/`: event modules।
- `bot/loadCommands.js` এবং `bot/loadEvents.js`: module loader।
- `bot/access.js`: owner/admin/whitelist/role access control।
- `bot/legacyContext.js`: পুরোনো command signature-এর Telegram compatibility layer।
- `bot/videoPager.js`: Next button দিয়ে পরের ভিডিও নতুন message হিসেবে পাঠায়।
- `MIGRATION-MANIFEST.json`: source command/event অনুযায়ী port status।
- `MIGRATION-NOTES.md`: কোন Messenger subsystem কীভাবে Telegram-এ বদলানো হয়েছে এবং কোন API সীমাবদ্ধতা আছে।
- `MIGRATION-AUDIT.md`: মূল রিপোজিটরির অনুপস্থিত/প্রতিস্থাপিত ফাইল, নিরাপত্তা সিদ্ধান্ত ও বাকি কাজের পূর্ণ audit।

Command modules-এর metadata ও folder structure রাখা হয়েছে। বর্তমান manifest অনুযায়ী source-এর ১৯৭টি JavaScript command-এর মধ্যে ৮৯টি Telegram-এ port হয়েছে; ৮৬টি pending, ২১টি platform limitation/safety কারণে বাদ, এবং ১টি example হিসেবে load হয় না। কোন ফাইলের অবস্থা কী, তা `MIGRATION-MANIFEST.json`-এ দেখানো আছে। এই হিসাব পরিবর্তিত হতে পারে। Messenger-only feature-কে কাজ করছে বলে দেখানো হয়নি।

## চালানোর কমান্ড

```bash
npm install
npm start
```

Syntax check এবং command/event module load smoke test:

```bash
npm run check
```

## Deployment

Docker: `docker build -t siyam-telegrambot .` তারপর container-এ `TELEGRAM_BOT_TOKEN` environment variable দিন।

Worker hosting: `Procfile`-এ `npm start` worker command দেওয়া আছে।


### Telegram group permissions

- BotFather থেকে bot তৈরি করে token নিন এবং `config.json`-এ বসান।
- `botUsername` ও `ownerUsername`-এ @ ছাড়া username দিন; সাধারণ message/video-তে Contact Owner ও Add Bot to Group button যুক্ত হবে।
- Welcome, leave, warn, ban, kick, group title/photo ও group lock-এর জন্য bot-কে প্রয়োজনীয় admin permissions দিন।
- সাধারণ group message-এর `onChat` auto-reply ও message count চালাতে BotFather-এর `/setprivacy` থেকে privacy mode disable করুন, অথবা bot-কে admin করুন।
- Owner account-কে bot-এ আগে `/start` পাঠাতে হবে, যাতে Telegram private message অনুমোদন করে।

## নিরাপত্তা

- Telegram token, credentials বা ব্যক্তিগত session data commit করবেন না।
- Bot-কে প্রয়োজনীয় chat/group permission-ই দিন।
- Bulk unsolicited messaging, account compromise বা platform restriction bypass করার feature যোগ করবেন না।

## Telegram event configuration

- `eventLogChatId`: optional log destination chat ID; set it in `config.json` to enable event logs.
- Welcome and membership handling uses Telegram group updates. Add the bot to the group; `chat_member` updates require the bot to be an administrator.
- Set `settings.sendLeaveMessage` to `true` to enable leave notices. Customize `settings.leaveMessage` if needed.
- `warnData` can contain per-chat warning records. A user with three or more warnings is banned when joining; the bot must have administrator permission.
- Telegram does not allow bots to force-add a user who left a group. Therefore the old `autoinvite` event is kept as a passive Telegram-compatible module and does not re-add users.
- The event logger does not contain any hard-coded bot token. Configure only the destination chat ID; use the main Telegram token from `telegramToken`.
