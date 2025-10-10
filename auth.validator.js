// validators/auth.validator.js

function validateAuthInput({ username, password }) {
  const errors = {};

  if (!username || username.trim() === '') {
    errors.username = 'Username is required';
  }

  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  const isValid = Object.keys(errors).length === 0;
  return { isValid, errors };
}

module.exports = { validateAuthInput };