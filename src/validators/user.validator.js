import { body } from "express-validator";
import User from "../models/user.model.js";

export const createUserValidation = [
  body("username")
    .notEmpty()
    .withMessage("username required")
    .isLength({ min: 4, max: 25 })
    .withMessage("username must be 4-25 characters")
    .custom(async (value) => {
      const existingUsername = await User.findOne({ email: value });
      if (existingUsername) {
        throw new Error("Email already exists");
      }
      return true;
    }),

  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .custom(async (value) => {
      const existingEmail = await User.findOne({ email: value });
      if (existingEmail) {
        throw new Error("Email already exists");
      }
      return true;
    }),
];
