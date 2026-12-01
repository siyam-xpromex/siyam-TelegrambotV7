const base = require("./addreply");
module.exports = {
  ...base,
  config: {
    ...base.config,
    name: "trigger",
    version: "1.0",
    category: "custom"
  }
};
