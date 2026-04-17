const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { addToBlacklist, isTokenBlacklisted } = require("../dao/BlacklistDAO");
const userRepository = require("../repositories/UserRepository");
const logger = require("../utils/logger");

class AuthService {
  generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      logger.error("Token verification error:", error);
      throw new Error("Invalid token");
    }
  }

  async hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }

  async validateToken(token) {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const expiry = new Date(decoded.exp * 1000); // Decode expiration timestamp

    // Save the token and expiry to the database
    await addToBlacklist(token, expiry);
  }
}

module.exports = new AuthService();
