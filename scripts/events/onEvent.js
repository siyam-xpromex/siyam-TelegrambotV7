const allOnEvent = global.GoatBot && Array.isArray(global.GoatBot.onEvent) ? global.GoatBot.onEvent : [];

module.exports = {
  config: {
    name: "onEvent",
    version: "1.1",
    author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍",
    description: "Loop to all event in global.GoatBot.onEvent and run when have new event",
    category: "events"
  },
  onStart: async context => {
    for (const item of allOnEvent) {
      if (typeof item === "string" || !item || typeof item.onStart !== "function") continue;
      await item.onStart(context);
    }
  }
};
