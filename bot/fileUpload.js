const axios = require("axios");
const FormData = require("form-data");

function getMedia(message) {
  const m = message?.reply_to_message || message;
  if (m.photo?.length) return { fileId: m.photo[m.photo.length - 1].file_id, name: "photo.jpg" };
  for (const key of ["video","document","audio","voice","animation"]) {
    if (m[key]?.file_id) return { fileId: m[key].file_id, name: m[key].document?.file_name || key + "-" + m[key].file_unique_id };
  }
  return null;
}

async function uploadToCatbox(bot, message) {
  const media = getMedia(message);
  if (!media) throw new Error("Reply to a photo, video, audio or document.");
  const url = await bot.getFileLink(media.fileId);
  const download = await axios.get(url, { responseType: "stream", timeout: 30000 });
  const form = new FormData();
  form.append("reqtype", "fileupload");
  form.append("fileToUpload", download.data, { filename: media.name });
  const response = await axios.post("https://catbox.moe/user/api.php", form, {
    headers: form.getHeaders(),
    timeout: 120000,
    maxBodyLength: Infinity,
    maxContentLength: Infinity
  });
  const result = String(response.data || "").trim();
  if (!/^https:\/\/files\.catbox\.moe\//i.test(result)) throw new Error("Catbox rejected the upload.");
  return result;
}
module.exports = { uploadToCatbox };
