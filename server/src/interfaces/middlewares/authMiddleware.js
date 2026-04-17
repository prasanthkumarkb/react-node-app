const jwt = require("jsonwebtoken");
const { errorResponse } = require("../../utils/responseHelper");
const { isTokenBlacklisted } = require("../../dao/BlacklistDAO");
const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return errorResponse(res, "Unauthorized", 401);
  try {
    const isBlacklisted = await isTokenBlacklisted(token);
    if (isBlacklisted) {
      return errorResponse(res, "Token has been blacklisted", 401);
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    if (err.name === "TokenExpiredError") {
      return errorResponse(res, "Unauthorized: Token expired", 401);
    }
    return errorResponse(res, "Unauthorized: Invalid token", 401);
  }
};

module.exports = authMiddleware;
