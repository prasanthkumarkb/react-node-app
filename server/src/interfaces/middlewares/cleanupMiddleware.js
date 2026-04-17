const { cleanupExpiredTokens } = require("../../dao/BlacklistDAO");

const cleanupMiddleware = async (req, res, next) => {
  try {
    // Clean up expired tokens
    await cleanupExpiredTokens();
    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    console.error("Error during cleanup:", error);
    next(); // Allow the request to continue even if cleanup fails
  }
};
module.exports = cleanupMiddleware;
