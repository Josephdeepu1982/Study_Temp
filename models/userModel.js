import { getDb } from "../config/db.js";

import bcrypt from "bcryptjs";

/**
 * Creates a new user in the database after hashing the password with bcrypt.
 * @param {Object} param0 - The user data.
 * @param {string} param0.name - The user's name.
 * @param {string} param0.email - The user's email.
 * @param {string} param0.password - The user's plain password to be hashed.
 * @returns {Promise<Object>} The created user object including the hashed password.
 */
async function createUser({ name, email, password }) {
  const db = await getDb();
  const normalizedEmail = email.toLowerCase();

  // Hash the password before storing
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const result = await db.run(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, normalizedEmail, hashedPassword]
  );

  return {
    id: result.lastID,
    name,
    email: normalizedEmail,
    password: hashedPassword,
  };
}

// add a function to verify user credentials
async function verifyUserCredentials(email, password) {
  const db = await getDb();
  const normalizedEmail = email.toLowerCase();
  const user = await db.get("SELECT id, name, email, password FROM users WHERE email = ?", [
    normalizedEmail,
  ]);

  if (!user) {
    return false;
  }

  return await bcrypt.compare(password, user.password);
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

export { createUser, findUserByEmail, toSafeUser, verifyUserCredentials };
