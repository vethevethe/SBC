const { Scenes, Markup } = require('telegraf');
const subjects = require('../services/subjects');
const slots = require('../services/slots');
const leads = require('../services/leads');
const { notifyAdmins } = require('../services/admin');

const PHONE_RE = /^[+\d][\d\s-]{6,}$/;

function subjectKeyboard(list) {
  return Markup.inlineKeyboard(
    list.map((s) => [Markup.button.callback(s.name, `subject:${s.id}`)])
  );
}

function trialKeyboard() {
  return Markup.inlineKeyboard([
    [Markup.button.callback('Yes, book a free trial', 'trial:yes')],
    [Markup.button.callback('No thanks, just info', 'trial:no')],
  ]);
}

function slotKeyboard(list) {
  return Markup.inlineKeyboard(
    list.map((s) => [
      Markup.button.callback(formatSlotLabel(s), `slot:${s.id}`),
    ])
  );
}

function formatSlotLabel(slot) {
  return new Date(slot.starts_at).toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const booking = new Scenes.WizardScene(
  'booking-flow',

  // Step 0: greet, offer subjects
  async (ctx) => {
    const list = await subjects.listActiveSubjects();
    if (list.length === 0) {
      await ctx.reply('Sorry, we have no subjects configured right now. Please try again later.');
      return ctx.scene.leave();
    }
    ctx.wizard.state.data = {};
    await ctx.reply(
      "Hi! 👋 Welcome to our tutoring center.\nWhat subject are you looking for help with?",
      subjectKeyboard(list)
    );
    return ctx.wizard.next();
  },

  // Step 1: receive subject, ask grade
  async (ctx) => {
    if (!ctx.callbackQuery) {
      await ctx.reply('Please tap one of the subject buttons above.');
      return;
    }
    const subjectId = ctx.callbackQuery.data.replace('subject:', '');
    const subject = await subjects.getSubjectById(subjectId);
    if (!subject) {
      await ctx.answerCbQuery('That subject is no longer available.');
      return;
    }
    ctx.wizard.state.data.subjectId = subject.id;
    ctx.wizard.state.data.subjectName = subject.name;
    await ctx.answerCbQuery();
    await ctx.reply(`Got it, ${subject.name}. What grade is your child in?`);
    return ctx.wizard.next();
  },

  // Step 2: receive grade, ask issue
  async (ctx) => {
    if (!ctx.message?.text) {
      await ctx.reply('Please type the grade, e.g. "Grade 5".');
      return;
    }
    ctx.wizard.state.data.grade = ctx.message.text.trim();
    await ctx.reply('Thanks. Briefly, what is your child struggling with?');
    return ctx.wizard.next();
  },

  // Step 3: receive issue, offer trial
  async (ctx) => {
    if (!ctx.message?.text) {
      await ctx.reply('Please describe the issue in a short message.');
      return;
    }
    ctx.wizard.state.data.issue = ctx.message.text.trim();
    await ctx.reply(
      'We offer a free trial session so you can meet a tutor before committing. Would you like to book one?',
      trialKeyboard()
    );
    return ctx.wizard.next();
  },

  // Step 4: receive trial decision
  async (ctx) => {
    if (!ctx.callbackQuery) {
      await ctx.reply('Please tap Yes or No above.');
      return;
    }
    await ctx.answerCbQuery();
    const wantsTrial = ctx.callbackQuery.data === 'trial:yes';
    ctx.wizard.state.data.wantsTrial = wantsTrial;

    if (!wantsTrial) {
      await ctx.reply(
        "No problem! Feel free to message us again whenever you're ready to book a trial. 😊"
      );
      return ctx.scene.leave();
    }

    await ctx.reply("Great! Let's get your details. What is the parent's name?");
    return ctx.wizard.next();
  },

  // Step 5: parent name -> ask child name
  async (ctx) => {
    if (!ctx.message?.text) {
      await ctx.reply('Please type the parent\'s name.');
      return;
    }
    ctx.wizard.state.data.parentName = ctx.message.text.trim();
    await ctx.reply("And what is your child's name?");
    return ctx.wizard.next();
  },

  // Step 6: child name -> ask phone
  async (ctx) => {
    if (!ctx.message?.text) {
      await ctx.reply("Please type your child's name.");
      return;
    }
    ctx.wizard.state.data.childName = ctx.message.text.trim();
    await ctx.reply('Last thing: what phone number can we reach you on?');
    return ctx.wizard.next();
  },

  // Step 7: phone -> create lead, find slots
  async (ctx) => {
    const phone = ctx.message?.text?.trim();
    if (!phone || !PHONE_RE.test(phone)) {
      await ctx.reply('That doesn\'t look like a valid phone number. Please try again.');
      return;
    }
    ctx.wizard.state.data.phone = phone;

    const data = ctx.wizard.state.data;
    const lead = await leads.createLead({
      telegramChatId: ctx.chat.id,
      telegramUsername: ctx.from.username || null,
      subjectId: data.subjectId,
      grade: data.grade,
      issue: data.issue,
      wantsTrial: data.wantsTrial,
      parentName: data.parentName,
      childName: data.childName,
      phone: data.phone,
    });
    ctx.wizard.state.data.leadId = lead.id;

    const matches = await slots.findMatchingOpenSlots(data.subjectId, data.grade, 3);
    if (matches.length === 0) {
      await ctx.reply(
        "Thanks! We don't have an open trial slot for this subject/grade right now, but our team will reach out shortly to schedule one."
      );
      return ctx.scene.leave();
    }

    ctx.wizard.state.data.offeredSlots = matches;
    await ctx.reply('Here are our next available trial slots:', slotKeyboard(matches));
    return ctx.wizard.next();
  },

  // Step 8: slot selection -> hold, confirm, notify admin
  async (ctx) => {
    if (!ctx.callbackQuery) {
      await ctx.reply('Please tap one of the time slots above.');
      return;
    }
    const slotId = ctx.callbackQuery.data.replace('slot:', '');
    const data = ctx.wizard.state.data;

    const hold = await slots.holdSlot(slotId, data.leadId);
    if (!hold) {
      await ctx.answerCbQuery('Sorry, that slot was just taken.');
      const remaining = (data.offeredSlots || []).filter((s) => s.id !== slotId);
      if (remaining.length === 0) {
        await ctx.reply('All offered slots are now taken. Our team will follow up to find another time.');
        return ctx.scene.leave();
      }
      ctx.wizard.state.data.offeredSlots = remaining;
      await ctx.reply('Please pick one of the remaining slots:', slotKeyboard(remaining));
      return;
    }

    await ctx.answerCbQuery('Slot held!');
    await slots.confirmBooking(hold.booking.id, slotId);

    const slot = await slots.getSlotById(slotId);
    const subject = await subjects.getSubjectById(data.subjectId);

    await ctx.reply(
      `🎉 Booking confirmed for ${formatSlotLabel(slot)} — ${subject.name}. We'll see ${data.childName} then! A team member may reach out to ${data.phone} to confirm details.`
    );

    await notifyAdmins(ctx.telegram, {
      lead: {
        parent_name: data.parentName,
        child_name: data.childName,
        phone: data.phone,
        grade: data.grade,
        issue: data.issue,
      },
      subject,
      slot,
    });

    return ctx.scene.leave();
  }
);

module.exports = booking;
