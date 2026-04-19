import { createUser, findUserByEmail, toSafeUser } from "../models/userModel.js";

function signup(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email, and password are required",
    });
  }

  const existingUser = findUserByEmail(email); //calls the findUserByEmail function in userModel.js to find a user with the email

  if (existingUser) {
    return res.status(409).json({
      message: "User already exists",
    });
  }

  const user = createUser({ name, email, password }); //calls the createUser function in userModel.js to create a new user

  return res.status(201).json({
    message: "Signup successful",
    user: toSafeUser(user), //calls the toSafeUser function in userModel.js to return a safe user object
  });
}

function login(req, res) {
  const { email, password } = req.body; //Take email and password from req.body and store them in constants

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const user = findUserByEmail(email); // Uses the email from req to find a user

  if (!user || user.password !== password) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  return res.status(200).json({
    message: "Login successful",
    user: toSafeUser(user),
  });
}

export { signup, login };
