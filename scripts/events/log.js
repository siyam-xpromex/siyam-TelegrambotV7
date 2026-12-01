/**
 * Event: basic message logging
 * Author: SIYAM HASAN (project attribution)
 */
module.exports = {
  config: { name: "messageLog", version: "1.0", author: "SIYAM HASAN", category: "events" },
  onStart: async ({ message }) => { if (message?.text) console.log("[MSG]", message.chat.id, message.from?.id, message.text); }
};
