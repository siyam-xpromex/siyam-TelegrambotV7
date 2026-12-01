const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const roots = ["index.js", "bot", "scripts/cmds", "scripts/events", "scripts/smoke.js"];
const files = [];
function walk(target) {
  if (!fs.existsSync(target)) return;
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (target.endsWith(".js")) files.push(target);
    return;
  }
  for (const name of fs.readdirSync(target)) walk(path.join(target, name));
}
for (const item of roots) walk(path.join(root, item));

let failed = 0;
const fail = message => {
  failed++;
  process.stderr.write("[CHECK FAILED] " + message + "\n");
};

for (const file of [...new Set(files)]) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    fail("Syntax error in " + path.relative(root, file) + "\n" + (result.stderr || result.stdout));
  }

  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(/require\(["'](\.[^"']+)["']\)/g)) {
    const request = match[1];
    const base = path.resolve(path.dirname(file), request);
    const candidates = [base, base + ".js", base + ".json", path.join(base, "index.js")];
    if (!candidates.some(candidate => fs.existsSync(candidate))) {
      fail("Unresolved relative import in " + path.relative(root, file) + ": " + request);
    }
  }
}

for (const relative of ["package.json", "config.example.json", "MIGRATION-MANIFEST.json", "AUTHOR-METADATA.json"]) {
  try { JSON.parse(fs.readFileSync(path.join(root, relative), "utf8")); }
  catch (error) { fail("Invalid JSON in " + relative + ": " + error.message); }
}

const requiredFiles = [
  "index.js", "bot/loadCommands.js", "bot/loadEvents.js", "bot/legacyContext.js",
  "bot/access.js", "bot/jsonStore.js", "config.example.json", "scripts/smoke.js"
];
for (const relative of requiredFiles) {
  if (!fs.existsSync(path.join(root, relative))) fail("Required runtime file missing: " + relative);
}

try {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "MIGRATION-MANIFEST.json"), "utf8"));
  const commandCount = fs.readdirSync(path.join(root, "scripts/cmds")).filter(name => name.endsWith(".js")).length;
  const eventCount = fs.readdirSync(path.join(root, "scripts/events")).filter(name => name.endsWith(".js") && !name.endsWith(".eg.js")).length;
  if (manifest.summary.destinationTelegramCommandModules !== commandCount) {
    fail("Manifest command count does not match scripts/cmds (" + manifest.summary.destinationTelegramCommandModules + " vs " + commandCount + ").");
  }
  if (manifest.summary.telegramEventModules !== eventCount) {
    fail("Manifest event count does not match scripts/events (" + manifest.summary.telegramEventModules + " vs " + eventCount + ").");
  }
} catch (error) {
  fail("Could not validate migration manifest: " + error.message);
}

console.log("Checked " + new Set(files).size + " JavaScript files; failures: " + failed);
if (failed) process.exit(1);
