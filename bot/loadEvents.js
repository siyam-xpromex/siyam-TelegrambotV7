/**
 * Loads standalone event modules.
 * Files ending in .eg.js are examples and are not executed.
 */
const fs = require("fs");
module.exports = dir => fs.readdirSync(dir)
  .filter(file => file.endsWith(".js") && !file.endsWith(".eg.js"))
  .flatMap(file => {
    try {
      const mod = require(dir + "/" + file);
      return typeof mod.onStart === "function" ? [mod] : [];
    } catch (error) {
      console.error("Event load failed:", file, error.message);
      return [];
    }
  });
