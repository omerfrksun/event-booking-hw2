const express = require("express");
const router = express.Router();
const { getDb } = require("../db/connection");

function getAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });
}
function allAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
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

/**
 * CREATE TicketType (form)
 * GET /ticket-types/new?event_id=1
 */
router.get("/new", async (req, res, next) => {
  const db = getDb();
  try {
    const event_id = Number(req.query.event_id);
    if (!event_id) return res.status(400).send("event_id is required");

    const event = await getAsync(db, "SELECT event_id, title FROM Event WHERE event_id = ?;", [event_id]);
    if (!event) return res.status(404).send("Event not found");

    res.render("ticketTypes/new", { event, errors: [] });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

/**
 * CREATE TicketType (submit)
 * POST /ticket-types
 */
router.post("/", async (req, res, next) => {
  const db = getDb();
  try {
    const { event_id, name, price, quota } = req.body;
    const eid = Number(event_id);

    await runAsync(
      db,
      "INSERT INTO TicketType (event_id, name, price, quota) VALUES (?, ?, ?, ?);",
      [eid, name, Number(price), Number(quota)]
    );

    res.redirect(`/events/${eid}`);
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

/**
 * UPDATE TicketType (form)
 * GET /ticket-types/:id/edit
 */
router.get("/:id/edit", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);
    const tt = await getAsync(db, "SELECT * FROM TicketType WHERE ticket_type_id = ?;", [id]);
    if (!tt) return res.status(404).send("Ticket type not found");

    const event = await getAsync(db, "SELECT event_id, title FROM Event WHERE event_id = ?;", [tt.event_id]);
    res.render("ticketTypes/edit", { tt, event, errors: [] });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

/**
 * UPDATE TicketType (submit)
 * POST /ticket-types/:id
 */
router.post("/:id", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);
    const { name, price, quota } = req.body;

    const tt = await getAsync(db, "SELECT event_id FROM TicketType WHERE ticket_type_id = ?;", [id]);
    if (!tt) return res.status(404).send("Ticket type not found");

    await runAsync(
      db,
      "UPDATE TicketType SET name = ?, price = ?, quota = ? WHERE ticket_type_id = ?;",
      [name, Number(price), Number(quota), id]
    );

    res.redirect(`/events/${tt.event_id}`);
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

// DELETE TicketType
router.post("/:id/delete", async (req, res, next) => {
  const db = getDb();
  try {
    const id = Number(req.params.id);
    const tt = await getAsync(db, "SELECT ticket_type_id, event_id FROM TicketType WHERE ticket_type_id = ?;", [id]);
    if (!tt) return res.status(404).send("Ticket type not found");

    await runAsync(db, "DELETE FROM TicketType WHERE ticket_type_id = ?;", [id]);
    res.redirect(`/events/${tt.event_id}`);
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

module.exports = router;
