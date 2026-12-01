/**
 * Telegram-native command permissions.
 * role 0: everyone; role 1: configured admin or current chat administrator;
 * role 2: configured bot owner only.
 */
module.exports.check = async (msg, commandConfig, config, bot) => {
  const userId = String(msg.from?.id ?? "");
  const ownerId = String(config.ownerId ?? "");
  const admins = (config.adminIds || []).map(String);
  const isOwner = userId === ownerId && ownerId !== "";
  let isAdmin = admins.includes(userId);
  if (!isAdmin && bot && msg.chat && ["group", "supergroup"].includes(msg.chat.type)) {
    try {
      const member = await bot.getChatMember(msg.chat.id, Number(userId));
      isAdmin = ["administrator", "creator"].includes(member.status);
    } catch {}
  }
  if (commandConfig.role === 2 && !isOwner)
    return { ok: false, role: isAdmin ? 1 : 0, message: "⛔ শুধু Owner এই কমান্ড ব্যবহার পারবেন।" };
  if (isOwner || isAdmin) return { ok: true, role: isOwner ? 2 : 1 };
  if (config.whitelist?.enabled && !(config.whitelist.userIds || []).map(String).includes(userId))
    return { ok: false, role: 0, message: "⛔ এই বট ব্যবহারের অনুমতি আপনার নেই।" };
  const ignored = (config.adminOnly?.ignoreCommands || []).includes(commandConfig.name);
  const globalOnly = Boolean(config.adminOnly?.enabled);
  const chatOnly = (config.adminOnlyChats || []).map(String).includes(String(msg.chat?.id));
  if ((globalOnly || chatOnly) && !ignored)
    return { ok: false, role: 0, message: "🔒 বর্তমানে এই বট/গ্রুপ Admin-only মোডে আছে।" };
  if (commandConfig.role === 1)
    return { ok: false, role: 0, message: "⛔ এই কমান্ডের জন্য গ্রুপ Admin বা Bot Admin হতে হবে।" };
  return { ok: true, role: 0 };
};
