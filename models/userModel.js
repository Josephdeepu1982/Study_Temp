import { getDb } from "../config/db.js";

async function createUser({ name, email, password }) {
  const db = await getDb();
  const normalizedEmail = email.toLowerCase();

  const result = await db.run(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, normalizedEmail, password]
  );

  return {
    id: result.lastID,
    name,
    email: normalizedEmail,
    password,
  };
}

async function findUserByEmail(email) {
  const db = await getDb();

  return db.get("SELECT id, name, email, password FROM users WHERE email = ?", [
    email.toLowerCase(),
  ]);
}

// The object returned by toSafeUser() is safe to send in API responses.
function toSafeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export { createUser, findUserByEmail, toSafeUser };
