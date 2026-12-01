const axios = require("axios");
const dns = require("dns").promises;
const net = require("net");
const path = require("path");

function isPrivate(ip) {
  if (net.isIPv4(ip)) return ip.startsWith("10.") || ip.startsWith("127.") || ip.startsWith("169.254.") || ip.startsWith("192.168.") || /^172\.(1[6-9]|2\d|3[01])\./.test(ip) || ip === "0.0.0.0";
  if (net.isIPv6(ip)) return ip === "::1" || ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80:");
  return true;
}

module.exports = {
  config: {
    name: "download",
    version: "1.4",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    countDown: 5,
    role: 0,
    shortDescription: "Download media from direct link",
    category: "media",
    guide: "{pn} <direct-link>"
  },
  onStart: async function ({ bot, message, args }) {
    const raw = args[0];
    if (!raw) return message.reply("» 👑 𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍 👑\n───────────────\n» ⚠️ একটি Direct Link দিন।\n» 💡 download https://example.com/video.mp4");
    let url;
    try {
      url = new URL(raw);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid URL");
      const records = await dns.lookup(url.hostname, { all: true });
      if (!records.length || records.some(x => isPrivate(x.address))) throw new Error("Private network host blocked");
    } catch {
      return message.reply("❌ নিরাপদ বা বৈধ HTTP/HTTPS লিংক দিন।");
    }
    const allowed = [".mp4",".mp3",".jpg",".jpeg",".png",".gif",".pdf",".docx",".txt",".zip",".webp",".mp4"];
    const ext = path.extname(url.pathname).toLowerCase();
    if (!allowed.includes(ext)) return message.reply("❌ Unsupported file type. Supported: mp4, mp3, jpg, png, gif, webp, pdf, docx, txt, zip");
    try {
      await message.reply("⏳ ফাইল ডাউনলোড হচ্ছে...");
      const response = await axios.get(url.toString(), { responseType: "arraybuffer", timeout: 30000, maxRedirects: 0, maxContentLength: 20 * 1024 * 1024, headers: { "User-Agent": "SIYAM-TelegramBot/1.0" } });
      const buffer = Buffer.from(response.data);
      if (!buffer.length || buffer.length > 20 * 1024 * 1024) throw new Error("File exceeds 20 MB limit");
      const name = path.basename(url.pathname) || "download" + ext;
      const caption = "✅ Download complete: " + name;
      if ([".jpg",".jpeg",".png",".gif",".webp"].includes(ext)) return bot.sendPhoto(message.chat.id, buffer, { caption });
      if (ext === ".mp4") return bot.sendVideo(message.chat.id, buffer, { caption });
      if (ext === ".mp3") return bot.sendAudio(message.chat.id, buffer, { caption, title: name });
      return bot.sendDocument(message.chat.id, buffer, { caption }, { filename: name });
    } catch (error) {
      console.error("[download]", error.message);
      return message.reply("❌ ডাউনলোড ব্যর্থ হয়েছে। ফাইলটি ২০ MB-এর মধ্যে এবং সরাসরি ডাউনলোডযোগ্য হতে হবে।");
    }
  }
};
