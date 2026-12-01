/**
 * Access checks for commands.
 * Author: SIYAM HASAN (project attribution)
 */
module.exports.check = (msg, commandConfig, config) => {
  const userId = String(msg.from?.id ?? "");
  const ownerId = String(config.ownerId ?? "");
  const admins = (config.adminIds || []).map(String);
  const isOwner = userId === ownerId && ownerId !== "";
  const isAdmin = admins.includes(userId);
  if (commandConfig.role === 2 && !isOwner)
    return { ok: false, message: "⛔ শুধু Owner এই কমান্ড ব্যবহার পারবেন।" };
  if (isOwner || isAdmin) return { ok: true };
  if (config.whitelist?.enabled && !(config.whitelist.userIds || []).map(String).includes(userId))
    return { ok: false, message: "⛔ এই বট ব্যবহারের অনুমতি আপনার নেই।" };
  if (config.adminOnly?.enabled && !(config.adminOnly.ignoreCommands || []).includes(commandConfig.name))
    return { ok: false, message: "🔒 বর্তমানে বট Admin-only মোডে আছে।" };
  if (commandConfig.role === 1 && !isAdmin)
    return { ok: false, message: "⛔ শুধু Admin এই কমান্ড ব্যবহার পারবেন।" };
  return { ok: true };
};
