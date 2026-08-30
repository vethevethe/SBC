const config = require('../config');

function formatDateTime(date) {
  return new Date(date).toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

async function notifyAdmins(telegram, { lead, subject, slot }) {
  const text = [
    '📅 New trial booking confirmed',
    `Subject: ${subject.name} (${lead.grade})`,
    `Time: ${formatDateTime(slot.starts_at)} - ${formatDateTime(slot.ends_at)}`,
    `Parent: ${lead.parent_name}`,
    `Child: ${lead.child_name}`,
    `Phone: ${lead.phone}`,
    lead.issue ? `Issue: ${lead.issue}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  await Promise.all(
    config.adminChatIds.map((chatId) =>
      telegram.sendMessage(chatId, text).catch((err) => {
        console.error(`Failed to notify admin chat ${chatId}:`, err.message);
      })
    )
  );
}

module.exports = { notifyAdmins };
