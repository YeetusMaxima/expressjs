import { body, validationResult } from "express-validator";
import User from "../models/user.model.js";
import { ErrorMessage } from "../utils/ErrorMessage.js";




///product validation

//middleware

export const validationHandler = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = ErrorMessage("Validation failed", 400);

    // // attach validation details
    error.errors = errors.array().map(err=>({
        field:err.path,
        message:err.msg
    }));

    return next(error);
  }

  next();
};