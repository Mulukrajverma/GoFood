const jwt = require("jsonwebtoken");
const jwtSecret = "HaHa";

// Middleware to fetch user from JWT token
const fetchUser = (req, res, next) => {
  // Get token from header
  const token = req.header("auth-token");

  if (!token) {
    return res.status(401).json({ error: "Missing authentication token" });
  }

  try {
    // Verify token
    const data = jwt.verify(token, jwtSecret);

    // Attach user data to request object
    req.user = data.user;

    next(); // move to next middleware / route
  } catch (error) {
    return res.status(401).json({ error: "Invalid authentication token" });
  }
};

module.exports = fetchUser;
