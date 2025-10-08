function validateUser(req, res, next) {
  const { username, email, password } = req.body;

  // Basic checks
  if (!username || typeof username !== 'string') {
    return res.status(400).json({ error: 'Username is required and must be a string.' });
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required.' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  next(); // All checks passed, move to the next middleware or route
}

module.exports = validateUser;

