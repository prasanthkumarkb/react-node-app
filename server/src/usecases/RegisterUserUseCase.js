const User = require("../entities/User");
const UserRepository = require("../repositories/UserRepository");
const AuthService = require("../services/AuthService");

class RegisterUserUseCase {
  async execute(data) {
    const { username, email, password } = data;
    const existingUser = await UserRepository.findUserByEmail(email);
    if (existingUser) throw new Error("Email already in use.");

    const hashedPassword = await AuthService.hashPassword(password);
    const user = new User(null, username, email, hashedPassword);
    return UserRepository.createUser(user);
  }
}

module.exports = new RegisterUserUseCase();
