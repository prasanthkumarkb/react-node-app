const UserRepository = require("../repositories/UserRepository");
const AuthService = require("../services/AuthService");

class LoginUserUseCase {
  async execute(data) {
    const { email, password } = data;
    const user = await UserRepository.findUserByEmail(email);
    if (!user) throw new Error("Invalid credentials.");

    const isPasswordValid = await AuthService.verifyPassword(
      password,
      user.password
    );
    if (!isPasswordValid) throw new Error("Invalid credentials.");

    const token = AuthService.generateToken({ id: user.id, email: user.email });
    return { token, user };
  }
}

module.exports = new LoginUserUseCase();
