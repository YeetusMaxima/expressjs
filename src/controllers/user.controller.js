import User from "../models/user.model.js";
import mongoose from "mongoose";
import { ErrorMessage } from "../utils/ErrorMessage.js";

// ================== GET ALL USERS ==================
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    if(!users|| users.length===0) return next(ErrorMessage("Users not found",404))
  } catch (error) {
    next(error)
  }
};

// ================== GET SINGLE USER ==================
export const getUser = async (req, res,next) => {
  try {
    const user_id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return next(ErrorMessage("Invalid id format",400))
    }

    const user = await User.findById(user_id);

    if (!user) {
      return next(ErrorMessage("user not found",404))
    }

    res.status(200).json({
      message: "User found successfully",
      user: user,
    });
  } catch (error) {
    next(error);
  }
};

// ================== CREATE NEW USER ==================
export const createUser = async (req, res,next) => {
  try {
    

    const newUser = await User.create({
      ...req.body,
      profilePic :req.file.path
    });

    res.status(201).json({
      message: "New user added successfully",
      user: newUser,
    });
  } catch (error) {
    next(error)
  }
};

// ================== DELETE USER ==================
export const deleteUser = async (req, res,next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(ErrorMessage("Invalid id format",400))
    }


    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return next(ErrorMessage("User not found",404))
    }

    res.status(200).json({
      message: `User with id ${id} deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================== UPDATE USER (PUT) ==================
export const updateUser = async (req, res,next) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, email, password },
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully (PUT)",
      user: updatedUser,
    });
  } catch (error) {
    next(error)
  }
};

// ================== PARTIAL UPDATE USER (PATCH) ==================
export const updateUserByPatch = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully (PATCH)",
      user: updatedUser,
    });
  } catch (error) {
    next(error)
  }
};
