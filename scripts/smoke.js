const path = require("path");
const fs = require("fs");
const os = require("os");
const assert = require("assert");
const root = path.join(__dirname, "..");

global.GoatBot = { onEvent: [], onReaction: new Map(), onReply: new Map(), commands: new Map(), events: [] };
global.utils = {
  getTime: () => new Date().toISOString(),
  randomString: n => "x".repeat(n || 1),
  randomNumber: (a,b) => a,
  getStreamFromURL: async () => { throw new Error("Network disabled during smoke test"); }
};

async function main() {
  const loadCommands = require("../bot/loadCommands");
  const loadEvents = require("../bot/loadEvents");
  const commands = loadCommands(path.join(root, "scripts", "cmds"));
  const events = loadEvents(path.join(root, "scripts", "events"));
  const unique = new Set(commands.values());
  const commandFiles = fs.readdirSync(path.join(root, "scripts", "cmds")).filter(file => file.endsWith(".js"));
  const eventFiles = fs.readdirSync(path.join(root, "scripts", "events")).filter(file => file.endsWith(".js") && !file.endsWith(".eg.js"));

  if (unique.size !== commandFiles.length) {
    throw new Error("Only " + unique.size + "/" + commandFiles.length + " command files loaded.");
  }
  if (events.length !== eventFiles.length) {
    throw new Error("Only " + events.length + "/" + eventFiles.length + " event files loaded.");
  }
  for (const command of unique) {
    assert.ok(command.config?.name, "Every command must declare config.name");
    assert.strictEqual(typeof command.onStart, "function", command.config?.name + " must export onStart");
  }

  const { createStore } = require("../bot/jsonStore");
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "siyam-telegram-smoke-"));
  try {
    const store = createStore(path.join(tempRoot, "test.json"), { data: {} });
    await store.set("42", "nested-value", "data.example");
    assert.strictEqual(await store.get("42", "data.example"), "nested-value", "Dotted-field reads must work");
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }

  console.log("Loaded " + unique.size + " command modules and " + events.length + " event modules; JSON store checks passed.");
}

main().catch(error => {
  console.error("[SMOKE TEST FAILED]", error);
  process.exit(1);
});
