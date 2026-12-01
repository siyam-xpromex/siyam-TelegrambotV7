const path = require("path");
const fs = require("fs");
const root = path.join(__dirname, "..");
global.GoatBot = { onEvent: [], onReaction: new Map(), onReply: new Map(), commands: new Map(), events: [] };
global.utils = {
  getTime: () => new Date().toISOString(),
  randomString: n => "x".repeat(n || 1),
  randomNumber: (a,b) => a,
  getStreamFromURL: async () => { throw new Error("Network disabled during smoke test"); }
};
const loadCommands = require("../bot/loadCommands");
const loadEvents = require("../bot/loadEvents");
const commands = loadCommands(path.join(root, "scripts", "cmds"));
const events = loadEvents(path.join(root, "scripts", "events"));
const unique = new Set(commands.values());
const commandFiles = fs.readdirSync(path.join(root, "scripts", "cmds")).filter(file => file.endsWith(".js"));
const eventFiles = fs.readdirSync(path.join(root, "scripts", "events")).filter(file => file.endsWith(".js") && !file.endsWith(".eg.js"));
const invalid = [...unique].filter(command => !command.config?.name || typeof command.onStart !== "function");
if (unique.size !== commandFiles.length) {
  process.stderr.write("Only " + unique.size + "/" + commandFiles.length + " command files loaded. Check console errors above.\\n");
  process.exit(1);
}
if (events.length !== eventFiles.length) {
  process.stderr.write("Only " + events.length + "/" + eventFiles.length + " event files loaded. Check console errors above.\\n");
  process.exit(1);
}
if (invalid.length) {
  process.stderr.write("Invalid command exports: " + invalid.map(x => x.config?.name || "unknown").join(", ") + "\n");
  process.exit(1);
}
console.log("Loaded " + unique.size + " command modules and " + events.length + " event modules.");
