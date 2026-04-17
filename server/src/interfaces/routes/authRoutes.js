const express = require("express");
const AuthController = require("../controllers/AuthController");
const {
  registerValidation,
  loginValidation,
} = require("../validations/authValidation");
const { profileValidation, changePasswordValidation } = require("../validations/authValidation");
const validationMiddleware = require("../middlewares/validationMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post(
  "/register",
  validationMiddleware(registerValidation),
  AuthController.register
);
router.post(
  "/login",
  validationMiddleware(loginValidation),
  AuthController.login
);
router.post("/logout", AuthController.logout);
router.get("/dashboard", authMiddleware, AuthController.dashboard);
router.put(
  "/profile",
  authMiddleware,
  validationMiddleware(profileValidation),
  AuthController.updateProfile
);

router.put(
  "/password",
  authMiddleware,
  validationMiddleware(changePasswordValidation),
  AuthController.changePassword
);

module.exports = router;
