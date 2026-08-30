require('dotenv').config();

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

module.exports = {
  botToken: required('BOT_TOKEN'),
  databaseUrl: required('DATABASE_URL'),
  adminChatIds: (process.env.ADMIN_CHAT_IDS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  holdMinutes: Number(process.env.HOLD_MINUTES || 10),
};
