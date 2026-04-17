const { body } = require("express-validator");

const registerValidation = [
  body("username").notEmpty().withMessage("Username is required"),
  body("email").isEmail().withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

const loginValidation = [
  body("email").isEmail().withMessage("Invalid email address"),
  body("password").notEmpty().withMessage("Password is required"),
];

const profileValidation = [
  body("username").optional().isLength({ min: 1 }).withMessage("Username must not be empty"),
  body("email").optional().isEmail().withMessage("Invalid email address"),
];

const changePasswordValidation = [
  body("oldPassword").notEmpty().withMessage("Current password is required"),
  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("New password must be at least 6 characters long"),
];

module.exports = { registerValidation, loginValidation, profileValidation, changePasswordValidation };
