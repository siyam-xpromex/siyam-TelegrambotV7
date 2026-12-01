/**
 * Loads standalone command modules (plain editable JavaScript).
 * Author: SIYAM HASAN (project attribution)
 */
const fs = require("fs");
module.exports = dir => {
  const map = new Map();
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".js"))) {
    try {
      const mod = require(dir + "/" + file);
      if (!mod.config?.name || typeof mod.onStart !== "function") { console.warn("Skipping invalid command:", file); continue; }
      map.set(mod.config.name.toLowerCase(), mod);
      if (typeof mod.handleEvent === "function" && Array.isArray(global.GoatBot?.onEvent)) {
        global.GoatBot.onEvent.push(mod);
      }
      for (const alias of mod.config.aliases || []) map.set(alias.toLowerCase(), mod);
    } catch (e) { console.error("Command load failed:", file, e.message); }
  }
  return map;
};
