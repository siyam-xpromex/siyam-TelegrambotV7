module.exports = {
  config: {
    name: "age",
    aliases: ["myage", "বয়স"],
    version: "11.0",
    author: "সিয়াম",
    role: 0,
    category: "utility",
    guide: "age <YYYY | DD/MM/YYYY | D Month YYYY>",
    countDown: 3
  },
  onStart: async function ({ bot, message, args }) {
    const chatId = message.chat.id;
    const input = args.join(" ").trim().replace(/\\s+/g, " ");
    if (!input) {
      return bot.sendMessage(chatId, "⚠️ জন্মতারিখ লিখুন।\nউদাহরণ: /age 2007 অথবা /age 01/05/2007");
    }
    const months = { jan:1, january:1, feb:2, february:2, mar:3, march:3, apr:4, april:4, may:5, jun:6, june:6, jul:7, july:7, aug:8, august:8, sep:9, september:9, oct:10, october:10, nov:11, november:11, dec:12, december:12 };
    let day=1, month=1, year;
    if (/^\\d{4}$/.test(input)) year=Number(input);
    else if (/^\\d{1,2}\\/\\d{1,2}\\/\\d{2,4}$/.test(input)) [day,month,year]=input.split("/").map(Number);
    else {
      const m=input.match(/^(\\d{1,2})\\s+([a-zA-Z]+)\\s+(\\d{4})$/);
      if (m) { day=Number(m[1]); month=months[m[2].toLowerCase()]; year=Number(m[3]); }
    }
    const birth=new Date(Date.UTC(year,month-1,day));
    const valid=Number.isInteger(year)&&month>=1&&month<=12&&day>=1&&birth.getUTCFullYear()===year&&birth.getUTCMonth()===month-1&&birth.getUTCDate()===day;
    if (!valid || birth>Date.now()) return bot.sendMessage(chatId,"❌ তারিখের ফরম্যাট ভুল বা ভবিষ্যতের তারিখ।");
    const now=new Date();
    let y=now.getUTCFullYear()-year, m=now.getUTCMonth()-(month-1), d=now.getUTCDate()-day;
    if (d<0) { m--; d+=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),0)).getUTCDate(); }
    if (m<0) { y--; m+=12; }
    const days=Math.floor((Date.now()-birth.getTime())/86400000);
    return bot.sendMessage(chatId, `🎂 AGE RESULT\n━━━━━━━━━━━━━━\nYears: ${y}\nMonths: ${m}\nDays: ${d}\nTotal days: ${days.toLocaleString("en-US")}\n━━━━━━━━━━━━━━\n👑 SIYAM Telegram Bot`);
  }
};
