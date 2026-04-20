import sqlite3 from "sqlite3";
import { open } from "sqlite";

let db;

async function getDb() {
  if (!db) {
    db = await open({
      filename: process.env.SQLITE_DB_PATH || "./database.sqlite",
      driver: sqlite3.Database,
    });
  }

  return db;
}

async function initializeDatabase() {
  const database = await getDb();

  await database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    )
  `);

  return database;
}

export { getDb, initializeDatabase };
