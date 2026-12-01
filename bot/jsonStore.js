const fs = require("fs");
const path = require("path");

function getPath(target, dotted) {
  const parts = String(dotted || "").split(".").filter(Boolean);
  let node = target;
  for (const part of parts) {
    if (node == null) return undefined;
    node = node[part];
  }
  return node;
}
function setPath(target, value, dotted) {
  const parts = String(dotted || "").split(".").filter(Boolean);
  let node = target;
  for (const part of parts.slice(0, -1)) node = node[part] ||= {};
  if (parts.length) node[parts.at(-1)] = value;
  else if (value && typeof value === "object") Object.assign(target, value);
}
function createStore(file, defaults = {}) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  let records = {};
  try { records = JSON.parse(fs.readFileSync(file, "utf8")); } catch {}
  const persist = () => fs.writeFileSync(file, JSON.stringify(records, null, 2));
  const normalize = id => String(id);
  return {
    async get(id, field) {
      const key = normalize(id);
      if (!records[key]) records[key] = { ...defaults, id: key };
      const value = records[key];
      Object.defineProperty(value, "set", { enumerable: false, configurable: true, value: async (targetId, update, fieldName) => {
        const target = records[normalize(targetId)] ||= { ...defaults, id: normalize(targetId) };
        setPath(target, update, fieldName); persist(); return target;
      }});
      persist();
      return field ? getPath(value, field) : value;
    },
    async create(id, initial = {}) { records[normalize(id)] = { ...defaults, ...initial, id: normalize(id) }; persist(); return records[normalize(id)]; },
    async set(id, value, field) {
      const key = normalize(id);
      records[key] ||= { ...defaults, id: key };
      setPath(records[key], value, field);
      persist();
      return records[key];
    },
    async getAll() { return Object.values(records); },
    async remove(id) { delete records[normalize(id)]; persist(); },
    async getName(id) {
      const row = records[normalize(id)];
      return row?.name || row?.firstName || String(id);
    },
    async refreshInfo(id, info = {}) { return this.set(id, info); }
  };
}
module.exports = { createStore };
