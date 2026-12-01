const axios = require("axios");

async function createGist({ filename, content, description = "Created by SIYAM Telegram Bot" }) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured in the hosting environment.");
  const response = await axios.post("https://api.github.com/gists", {
    description,
    public: true,
    files: { [filename]: { content: String(content) } }
  }, {
    timeout: 20000,
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });
  if (!response.data?.html_url) throw new Error("GitHub did not return a Gist URL.");
  return response.data.html_url;
}

module.exports = { createGist };
