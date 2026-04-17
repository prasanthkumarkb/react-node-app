const UserDAO = require("../dao/UserDAO");
const logger = require("../utils/logger");

class UserRepository {
  async createUser(user) {
    try {
      // delegate to UserDAO
      const newUser = await UserDAO.insertUser(user);

      logger.info("User created in database", {
        userId: newUser.id,
        email: newUser.email,
      });
      return newUser.id;
    } catch (error) {
      logger.error("Failed to create user in database", {
        error: error.message,
        email: user.email,
      });
      throw new Error("Database operation failed");
    }
  }

  async findUserByEmail(email) {
    try {
      const user = await UserDAO.findByEmail(email);

      if (user) logger.info("User found in database", { email });
      else logger.warn("User not found in database", { email });
      return user;
    } catch (error) {
      logger.error("Failed to query user in database", {
        error: error.message,
        email,
      });
      throw new Error("Database query failed");
    }
  }

  async findById(id) {
    try {
      const user = await UserDAO.findById(id);
      if (user) logger.info("User found by id", { id });
      else logger.warn("User not found by id", { id });
      return user;
    } catch (error) {
      logger.error("Failed to query user by id", { error: error.message, id });
      throw new Error("Database query failed");
    }
  }

  async updateUser(id, updatedData) {
    try {
      await UserDAO.updateUser(id, updatedData);
      logger.info("User updated in database", {
        id,
        fields: Object.keys(updatedData),
      });
    } catch (error) {
      logger.error("Failed to update user in database", {
        error: error.message,
        id,
      });
      throw new Error("Database operation failed");
    }
  }
}

module.exports = new UserRepository();
