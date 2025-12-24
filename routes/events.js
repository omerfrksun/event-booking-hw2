const express = require("express");
const router = express.Router();
const { getDb } = require("../db/connection");

function allAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}
function getAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });
}
function runAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

router.get("/", async (req, res, next) => {
  const db = getDb();
  try {
    const sql = `
      SELECT e.event_id, e.title, e.venue, e.start_time, e.end_time, e.capacity,
             o.name AS organizer_name
      FROM Event e
      JOIN Organizer o ON e.organizer_id = o.organizer_id
      ORDER BY e.created_at DESC;
    `;
    const events = await allAsync(db, sql);
    res.render("events/list", { events });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

router.get("/new", async (req, res, next) => {
  const db = getDb();
  try {
    const organizers = await allAsync(db, "SELECT organizer_id, name FROM Organizer ORDER BY name;");
    res.render("events/new", { organizers });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

router.post("/", async (req, res, next) => {
  const db = getDb();
  try {
    const { organizer_id, title, description, venue, start_time, end_time, capacity, tags_un1nf } = req.body;
    const sql = `
      INSERT INTO Event (organizer_id, title, description, venue, start_time, end_time, capacity, tags_un1nf)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    `;
    const result = await runAsync(db, sql, [
      Number(organizer_id),
      title,
      description || null,
      venue,
      start_time,
      end_time,
      Number(capacity),
      tags_un1nf || null
    ]);
    res.redirect(`/events/${result.lastID}`);
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

router.get("/:id", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);

    const event = await getAsync(db, `
      SELECT e.*, o.name AS organizer_name
      FROM Event e
      JOIN Organizer o ON e.organizer_id = o.organizer_id
      WHERE e.event_id = ?;
    `, [id]);

    if (!event) return res.status(404).send("Event not found");

    const ticketTypes = await allAsync(db, `
      SELECT ticket_type_id, name, price, quota
      FROM TicketType
      WHERE event_id = ?
      ORDER BY price ASC;
    `, [id]);

    const categories = await allAsync(db, `
      SELECT c.name
      FROM Category c
      JOIN EventCategory ec ON ec.category_id = c.category_id
      WHERE ec.event_id = ?
      ORDER BY c.name;
    `, [id]);

    res.render("events/detail", { event, ticketTypes, categories });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

router.get("/:id/edit", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);
    const event = await getAsync(db, "SELECT * FROM Event WHERE event_id = ?;", [id]);
    if (!event) return res.status(404).send("Event not found");
    const organizers = await allAsync(db, "SELECT organizer_id, name FROM Organizer ORDER BY name;");
    res.render("events/edit", { event, organizers });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

router.post("/:id", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);
    const { organizer_id, title, description, venue, start_time, end_time, capacity, tags_un1nf } = req.body;

    const sql = `
      UPDATE Event
      SET organizer_id = ?, title = ?, description = ?, venue = ?, start_time = ?, end_time = ?,
          capacity = ?, tags_un1nf = ?
      WHERE event_id = ?;
    `;
    await runAsync(db, sql, [
      Number(organizer_id),
      title,
      description || null,
      venue,
      start_time,
      end_time,
      Number(capacity),
      tags_un1nf || null,
      id
    ]);
    res.redirect(`/events/${id}`);
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

module.exports = router;
