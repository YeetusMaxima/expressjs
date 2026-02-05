import express from "express";
import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  updateUser,
  updateUserByPatch,
} from "../controllers/user.controller.js";
import {
  validationHandler,
  
} from "../middlewares/express.validation.middleware.js";
import { createUserValidation } from "../validators/user.validator.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.get("/list", getUsers);

router.get("/:id", getUser);

router.post(
  "/create",
  upload.single("profile"),
  createUserValidation,
  validationHandler,
  createUser,
);

router.delete("/delete/:id", deleteUser);

router.put("/update/:id", updateUser);

router.patch("/update/:id", updateUserByPatch);

export default router;
