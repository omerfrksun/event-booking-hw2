const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const { DB_PATH } = require("./connection");

const initSqlPath = path.join(__dirname, "init.sql");
const seedSqlPath = path.join(__dirname, "seed.sql");

function runSqlFile(db, filePath) {
  return new Promise((resolve, reject) => {
    const sql = fs.readFileSync(filePath, "utf-8");
    db.exec(sql, (err) => (err ? reject(err) : resolve()));
  });
}

(async function init() {
  const db = new sqlite3.Database(DB_PATH);
  try {
    await runSqlFile(db, initSqlPath);
    await runSqlFile(db, seedSqlPath);
    console.log("Database initialized and seeded:", DB_PATH);
  } catch (err) {
    console.error("DB init failed:", err);
    process.exitCode = 1;
  } finally {
    db.close();
  }
})();
