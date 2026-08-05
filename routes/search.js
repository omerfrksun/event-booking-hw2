const express = require("express");
const router = express.Router();
const { getDb } = require("../db/connection");

function allAsync(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}

// Deliberately vulnerable endpoint for SQL injection demonstration
router.get("/insecure", async (req, res, next) => {
  const db = getDb();
  try {
    const q = (req.query.q || "").trim();
    const sql = "SELECT event_id, title, venue, start_time FROM Event WHERE title LIKE '%" + q + "%' ORDER BY created_at DESC;";
    const results = await allAsync(db, sql); // vulnerable
    res.render("search/insecure", { q, results, sqlShown: sql });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

// Safe endpoint using parameterized query
router.get("/secure", async (req, res, next) => {
  const db = getDb();
  try {
    const q = (req.query.q || "").trim();
    const sql = "SELECT event_id, title, venue, start_time FROM Event WHERE title LIKE ? ORDER BY created_at DESC;";
    const results = await allAsync(db, sql, [`%${q}%`]);
    res.render("search/secure", { q, results, sqlShown: sql });
  } catch (e) {
    next(e);
  } finally {
    db.close();
  }
});

module.exports = router;
