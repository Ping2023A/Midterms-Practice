// services/register.service.js

const bcrypt = require('bcrypt');
const User = require('../models/user.model'); // adjust path as needed

// In-memory user store (replace with DB in production)
const users = [];

async function registerUser({ username, password, role = 'user' }) {
  // Check if username already exists
  const existingUser = users.find(u => u.username === username);
  if (existingUser) {
    return { success: false, message: 'Username already taken' };
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUser = new User(users.length + 1, username, hashedPassword, role);
  users.push(newUser);

  return { success: true, user: { id: newUser.id, username: newUser.username, role: newUser.role } };
}

module.exports = { registerUser };