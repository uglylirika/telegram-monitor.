const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply("Telegram Monitor запущен.");
});

bot.launch();

console.log("Bot started");
