const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const DB_PATH = path.join(__dirname, "database.sqlite");

function getDb() {
  const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) console.error("Failed to connect to SQLite:", err.message);
  });
  db.serialize(() => {
    db.run("PRAGMA foreign_keys = ON;");
    db.run("PRAGMA journal_mode = WAL;");
  });
  return db;
}

module.exports = { getDb, DB_PATH };
