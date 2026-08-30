const { Telegraf, Scenes, session } = require('telegraf');
const config = require('./config');
const bookingWizard = require('./scenes/booking.wizard');

const bot = new Telegraf(config.botToken);
const stage = new Scenes.Stage([bookingWizard]);

bot.use(session());
bot.use(stage.middleware());

bot.start((ctx) => ctx.scene.enter('booking-flow'));
bot.command('book', (ctx) => ctx.scene.enter('booking-flow'));
bot.command('cancel', async (ctx) => {
  if (ctx.scene.current) {
    await ctx.scene.leave();
    await ctx.reply('No problem, cancelled. Send /start whenever you want to try again.');
  } else {
    await ctx.reply('Nothing to cancel. Send /start to begin.');
  }
});

bot.catch((err, ctx) => {
  console.error(`Error for update ${ctx.update.update_id}:`, err);
  ctx.reply('Something went wrong on our end. Please try /start again.').catch(() => {});
});

bot.launch().then(() => {
  console.log('Tutoring bot is running.');
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
