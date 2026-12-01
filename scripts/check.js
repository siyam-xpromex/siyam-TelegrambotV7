const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const roots = ["index.js", "bot", "scripts/cmds", "scripts/events"];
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
for (const root of roots) walk(root);
let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    failed++;
    process.stderr.write(`\\n[SYNTAX ERROR] ${file}\\n${result.stderr || result.stdout}`);
  }
}
console.log(`Checked ${files.length} JavaScript files; syntax errors: ${failed}`);
if (failed) process.exit(1);
