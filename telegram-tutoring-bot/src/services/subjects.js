const db = require('../db');

async function listActiveSubjects() {
  const { rows } = await db.query(
    'select id, name from subjects where is_active = true order by name'
  );
  return rows;
}

async function getSubjectById(id) {
  const { rows } = await db.query('select id, name from subjects where id = $1', [id]);
  return rows[0] || null;
}

module.exports = { listActiveSubjects, getSubjectById };
