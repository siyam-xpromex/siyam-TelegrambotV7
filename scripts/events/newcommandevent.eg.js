/**
 * @Vietnamese
 * Trước tiên bạn cần có kiến thức về javascript như biến, hàm, vòng lặp, mảng, object, promise, async/await,... bạn có thể tìm hiểu thêm tại đây: https://developer.mozilla.org/en-US/docs/Web/JavaScript hoặc tại đây: https://www.w3schools.com/js/
 * Tiếp theo là kiến thức về Nodejs như require, module.exports, ... bạn có thể tìm hiểu thêm tại đây: https://nodejs.org/en/docs/
 * Và kiến thức về Telegram Bot API như sendMessage, getChatMember,... bạn có thể tìm hiểu thêm tại đây: https://core.telegram.org/bots/api
 * Nếu tên file kết thúc bằng `.eg.js` thì nó sẽ không được load vào bot, nếu muốn load vào bot thì đổi phần mở rộng của file thành `.js`
 */

/**
 * @English
 * First you need to have knowledge of javascript such as variables, functions, loops, arrays, objects, promise, async/await, ... you can learn more at here: https://developer.mozilla.org/en-US/docs/Web/JavaScript or here: https://www.w3schools.com/js/
 * Next is knowledge of Nodejs such as require, module.exports, ... you can learn more at here: https://nodejs.org/en/docs/
 * And knowledge of Telegram Bot API such as sendMessage, getChatMember,... you can learn more at here: https://core.telegram.org/bots/api
 * If the file name ends with `.eg.js` then it will not be loaded into the bot, if you want to load it into the bot then change the file extension to `.js`
 */

module.exports = {
  config: { name: "commandName", version: "1.0", author: "𝐒𝐈𝐘𝐀𝐌-𝐇𝐀𝐒𝐀𝐍", category: "events" },
  langs: {
    vi: { hello: "xin chào thành viên mới", helloWithName: "xin chào thành viên mới, Telegram ID của bạn là %1" },
    en: { hello: "hello new member", helloWithName: "hello new member, your Telegram ID is %1" }
  },
  // onStart runs when a Telegram group member joins (see Telegram Bot API chat_member updates).
  onStart: async function ({ bot, message, event }) {
    if (event && event.type === "new_chat_members" && event.user) {
      await bot.sendMessage(event.chat.id, `hello new member, your Telegram ID is ${event.user.id}`);
    }
  }
};
