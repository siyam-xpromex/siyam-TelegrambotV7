/**
 * Access checks for commands.
 * Author: SIYAM HASAN (project attribution)
 */
module.exports.check = (msg, commandConfig, config) => {
  const userId = String(msg.from?.id ?? "");
  const ownerId = String(config.ownerId ?? "");
  const admins = (config.adminIds || []).map(String);
  if (userId === ownerId || admins.includes(userId)) return { ok: true };
  if (config.whitelist?.enabled && !(config.whitelist.userIds || []).map(String).includes(userId))
    return { ok: false, message: "⛔ এই বট ব্যবহারের অনুমতি আপনার নেই।" };
  if (config.adminOnly?.enabled && !(config.adminOnly.ignoreCommands || []).includes(commandConfig.name))
    return { ok: false, message: "🔒 বর্তমানে বট Admin-only মোডে আছে।" };
  if (commandConfig.role === 2 && userId !== ownerId)
    return { ok: false, message: "⛔ শুধু Owner এই কমান্ড ব্যবহার করতে পারবেন।" };
  if (commandConfig.role === 1 && !admins.includes(userId))
    return { ok: false, message: "⛔ শুধু Admin এই কমান্ড ব্যবহার করতে পারবেন।" };
  return { ok: true };
};
