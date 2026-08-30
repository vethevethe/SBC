const db = require('../db');
const config = require('../config');

// Expired holds are released lazily whenever slots are queried, rather than
// via a background job, since this bot has no long-running scheduler.
async function releaseExpiredHolds(client = db) {
  await client.query(
    `update slots
        set status = 'open', held_by_lead_id = null, hold_expires_at = null
      where status = 'held' and hold_expires_at < now()`
  );
}

async function findMatchingOpenSlots(subjectId, grade, limit = 3) {
  await releaseExpiredHolds();
  const { rows } = await db.query(
    `select id, subject_id, grade, starts_at, ends_at
       from slots
      where subject_id = $1 and grade = $2 and status = 'open' and starts_at > now()
      order by starts_at asc
      limit $3`,
    [subjectId, grade, limit]
  );
  return rows;
}

async function holdSlot(slotId, leadId) {
  return db.withClient(async (client) => {
    await client.query('begin');
    try {
      await releaseExpiredHolds(client);

      const { rows } = await client.query(
        `select id, status from slots where id = $1 for update`,
        [slotId]
      );
      const slot = rows[0];
      if (!slot || slot.status !== 'open') {
        await client.query('rollback');
        return null;
      }

      const holdExpiresAt = new Date(Date.now() + config.holdMinutes * 60_000);
      await client.query(
        `update slots
            set status = 'held', held_by_lead_id = $1, hold_expires_at = $2
          where id = $3`,
        [leadId, holdExpiresAt, slotId]
      );

      const { rows: bookingRows } = await client.query(
        `insert into bookings (lead_id, slot_id, status)
         values ($1, $2, 'held')
         returning *`,
        [leadId, slotId]
      );

      await client.query('commit');
      return { holdExpiresAt, booking: bookingRows[0] };
    } catch (err) {
      await client.query('rollback');
      throw err;
    }
  });
}

async function confirmBooking(bookingId, slotId) {
  return db.withClient(async (client) => {
    await client.query('begin');
    try {
      await client.query(
        `update bookings set status = 'confirmed', confirmed_at = now() where id = $1`,
        [bookingId]
      );
      await client.query(`update slots set status = 'booked' where id = $1`, [slotId]);
      await client.query('commit');
    } catch (err) {
      await client.query('rollback');
      throw err;
    }
  });
}

async function getSlotById(slotId) {
  const { rows } = await db.query('select * from slots where id = $1', [slotId]);
  return rows[0] || null;
}

module.exports = {
  findMatchingOpenSlots,
  holdSlot,
  confirmBooking,
  getSlotById,
};
