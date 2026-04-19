const users = [];
let nextUserId = 1;

// In-memory user model placeholder until a real database layer is added.
function createUser({ name, email, password }) {
  const user = {
    id: nextUserId++,
    name,
    email: email.toLowerCase(),
    password,
  };

  users.push(user);
  return user;
}

function findUserByEmail(email) {
  return users.find((user) => user.email === email.toLowerCase());
}

//The object returned by toSafeUser() is a cleaned-up version of the user that is safe to send to the frontend.
function toSafeUser(user) {
  return { //returns a safe user object without the password
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export { createUser, findUserByEmail, toSafeUser };
