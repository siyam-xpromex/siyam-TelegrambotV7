const messages = [
  "❤️ তুমি হাসলে দিনটা সুন্দর লাগে।",
  "🌸 নিজের যত্ন নিও, তুমি গুরুত্বপূর্ণ।",
  "💌 দূরে থাকলেও ভালোবাসা আর সম্মান থাকুক।",
  "✨ আজকের দিনটা তোমার জন্য ভালো কাটুক।"
];
module.exports = {
  config: { name: "jan", aliases: ["jaan", "janu", "bby"], version: "1.4.1", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "jan", role: 0, countDown: 3, guide: "{pn} (reply to someone)" },
  onStart: async ({ bot, message }) => {
    const target = message.reply_to_message?.from;
    const name = target ? [target.first_name,target.last_name].filter(Boolean).join(" ") : message.from.first_name;
    return bot.sendMessage(message.chat.id, "💗 " + name + "\n" + messages[Math.floor(Math.random() * messages.length)]);
  }
};
