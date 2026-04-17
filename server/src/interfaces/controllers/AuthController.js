const RegisterUserUseCase = require("../../usecases/RegisterUserUseCase");
const LoginUserUseCase = require("../../usecases/LoginUserUseCase");
const GetDashboardUseCase = require("../../usecases/GetDashboardUseCase");
const LogoutUserUseCase = require("../../usecases/LogoutUserUseCase");
const { cleanupExpiredTokens } = require("../../dao/BlacklistDAO");
const {
  errorResponse,
  successResponse,
} = require("../../utils/responseHelper");
const logger = require("../../utils/logger");
const userRepository = require("../../repositories/UserRepository");
const AuthService = require("../../services/AuthService");

class AuthController {
  async register(req, res) {
    try {
      const userId = await RegisterUserUseCase.execute(req.body);
      logger.info("New user registered", { userId, email: req.body.email });
      return successResponse(
        res,
        "User registered successfully",
        { userId },
        201
      );
    } catch (error) {
      logger.error("Registration failed", {
        error: error.message,
        email: req.body.email,
      });
      return errorResponse(res, error.message);
    }
  }

  async login(req, res) {
    try {
      const result = await LoginUserUseCase.execute(req.body);
      logger.info("User login successful", { email: req.body.email });
      await cleanupExpiredTokens();
      return successResponse(res, "Login successful", result);
    } catch (error) {
      logger.warn("Login failed", {
        error: error.message,
        email: req.body.email,
      });
      return errorResponse(res, error.message);
    }
  }

  async logout(req, res) {
    try {
      const result = await LogoutUserUseCase.execute(req);
      logger.info("User loggedout successful");
      return successResponse(res, "Loggedout successful", result);
    } catch (error) {
      logger.warn("loggedout failed", {
        error: error.message,
      });
      return errorResponse(res, error.message);
    }
  }

  async dashboard(req, res) {
    try {
      const result = await GetDashboardUseCase.execute(req.user.id);
      logger.info("Dashboard accessed", { userId: req.user.id });
      return successResponse(
        res,
        "Dashboard data fetched successfully",
        result
      );
    } catch (error) {
      logger.error("Failed to fetch dashboard data", {
        error: error.message,
        userId: req.user.id,
      });
      return errorResponse(res, error.message);
    }
  }

  async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { username, email } = req.body;
      const updated = {};
      if (username) updated.username = username;
      if (email) updated.email = email;

      await userRepository.updateUser(userId, updated);
      logger.info("User profile updated", { userId });
      return successResponse(res, "Profile updated successfully");
    } catch (error) {
      logger.error("Profile update failed", { error: error.message, userId: req.user?.id });
      return errorResponse(res, error.message);
    }
  }

  async changePassword(req, res) {
    try {
      const userId = req.user.id;
      const { oldPassword, newPassword } = req.body;

      const user = await userRepository.findById(userId);
      if (!user) return errorResponse(res, "User not found");

      const match = await AuthService.verifyPassword(oldPassword, user.password);
      if (!match) return errorResponse(res, "Current password is incorrect");

      const hashed = await AuthService.hashPassword(newPassword);
      await userRepository.updateUser(userId, { password: hashed });
      logger.info("User changed password", { userId });
      return successResponse(res, "Password changed successfully");
    } catch (error) {
      logger.error("Change password failed", { error: error.message, userId: req.user?.id });
      return errorResponse(res, error.message);
    }
  }
}

module.exports = new AuthController();
