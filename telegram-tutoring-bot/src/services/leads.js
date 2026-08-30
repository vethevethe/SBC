const db = require('../db');

async function createLead({
  telegramChatId,
  telegramUsername,
  subjectId,
  grade,
  issue,
  wantsTrial,
  parentName,
  childName,
  phone,
}) {
  const { rows } = await db.query(
    `insert into leads
       (telegram_chat_id, telegram_username, subject_id, grade, issue,
        wants_trial, parent_name, child_name, phone)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     returning *`,
    [
      telegramChatId,
      telegramUsername,
      subjectId,
      grade,
      issue,
      wantsTrial,
      parentName,
      childName,
      phone,
    ]
  );
  return rows[0];
}

async function markLeadStatus(leadId, status) {
  await db.query('update leads set status = $1, updated_at = now() where id = $2', [
    status,
    leadId,
  ]);
}

module.exports = { createLead, markLeadStatus };
