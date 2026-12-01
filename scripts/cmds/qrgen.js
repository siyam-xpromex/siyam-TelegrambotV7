const QRCode = require("qrcode");
module.exports = {
  config: { name: "qrgen", aliases: ["qrcode"], version: "1.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "utility", role: 0, countDown: 3, guide: "{pn} <text or URL>" },
  onStart: async ({ bot, message, args }) => {
    const text = args.join(" ").trim();
    if (!text) return bot.sendMessage(message.chat.id, "Usage: /qrgen <text or URL>");
    if (text.length > 2000) return bot.sendMessage(message.chat.id, "❌ QR content is too long (maximum 2000 characters).");
    try {
      const buffer = await QRCode.toBuffer(text, { type: "png", width: 600, margin: 2, errorCorrectionLevel: "M" });
      return bot.sendPhoto(message.chat.id, buffer, { caption: "📱 QR Code generated successfully." });
    } catch (error) {
      return bot.sendMessage(message.chat.id, "❌ QR generation failed: " + error.message);
    }
  }
};
