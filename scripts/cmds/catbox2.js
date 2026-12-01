const base = require("./catbox");
module.exports = {
  ...base,
  config: {
    ...base.config,
    name: "catbox2",
    aliases: ["cb"],
    version: "1.7",
    author: "MahMUD",
    category: "tools"
  }
};
