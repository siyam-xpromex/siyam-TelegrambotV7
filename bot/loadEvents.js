/**
 * Loads standalone event modules.
 * Author: SIYAM HASAN (project attribution)
 */
const fs = require("fs");
module.exports = dir => fs.readdirSync(dir).filter(f => f.endsWith(".js")).flatMap(file => {
  try { const mod = require(dir + "/" + file); return typeof mod.onStart === "function" ? [mod] : []; }
  catch (e) { console.error("Event load failed:", file, e.message); return []; }
});
