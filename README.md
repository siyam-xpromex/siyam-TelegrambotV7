# SIYAM Telegram Bot V7 — Port, Phase 1

## বাংলা সেটআপ
1. GitHub থেকে repository ডাউনলোড করুন।
2. Node.js 20+ ইনস্টল করুন।
3. টার্মিনালে `npm install` চালান।
4. `config.json` খুলুন।
5. `telegramToken`-এর জায়গায় BotFather থেকে পাওয়া Telegram token বসান।
6. `ownerId`-এর জায়গায় নিজের Telegram numeric user ID বসান। (ID জানতে ID bot ব্যবহার করতে পারেন; কোনো token অন্যের কাছে দেবেন না।)
7. `contactUsername`-এ আপনার Telegram username লিখুন ( @ বাদ দিয়ে)।
8. `npm start` চালান। Bot polling শুরু করবে।

## Command file template
`scripts/cmds/`-এর প্রতিটি command স্বতন্ত্র JavaScript module; file সম্পাদনাযোগ্য। Metadata-তে author attribution রাখা হয়েছে; plain source file-এ লেখককে প্রযুক্তিগতভাবে অপরিবর্তনীয় করা যায় না—এটি enforce করতে আলাদা signed/verified ব্যবস্থা প্রয়োজন।

## Access controls
- `ownerId`: bot owner
- `adminIds`: additional administrators
- `whitelist.enabled`: whitelist mode toggle
- `adminOnly.enabled`: admin-only toggle

Phase 1 base is deliberately small; later phases port compatible commands/events individually.
