import {
  createUser,
  findUserByEmail,
  toSafeUser,
  verifyUserCredentials,
} from "../models/userModel.js";

async function signup(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const user = await createUser({ name, email, password });

    return res.status(201).json({
      message: "Signup successful",
      user: toSafeUser(user),
    });
  } catch (error) {
    console.error("Signup failed:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await findUserByEmail(email);
    const isValidPassword = user ? await verifyUserCredentials(email, password) : false;

    if (!user || !isValidPassword) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      message: "Login successful",
      user: toSafeUser(user),
    });
  } catch (error) {
    console.error("Login failed:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

export { signup, login };
