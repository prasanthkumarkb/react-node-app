const UserRepository = require("../repositories/UserRepository");
const AuthService = require("../services/AuthService");

class LogoutUserUseCase {
  async execute(req) {
    const token = req.headers["authorization"]?.split(" ")[1]; // Get token from Authorization header
    if (!token) throw new Error("Invalid token.");
    const tokenInfo = AuthService.validateToken(token);
    return { tokenInfo };
  }
}

module.exports = new LogoutUserUseCase();
