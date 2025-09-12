import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const registerUser = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fullName, email, password } = req.body;

    console.log(req.body);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      const error = new Error("Email is already in use");
      error.statusCode = 409;
      throw error;
    }

    if (password.length < 8) {
      const error = new Error("Password must be atleast 8 charachters");
      throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create(
      [
        {
          fullName,
          email,
          password: hashedPassword,
        },
      ],
      { session }
    );

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser[0]._id,
        fullName: newUser[0].fullName,
        email: newUser[0].email,
      },
      token: generateToken(newUser[0]._id),
    });

    await session.commitTransaction();
    session.endSession();
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error(error);
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  console.log(req.body)
  try {
    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("User doesn't exist");
      error.statusCode = 404;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      const error = new Error("Incorrect Password");
      error.statusCode = 403;
      throw error;
    }

    res.status(200).json({
      message: "Logged in successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getUserInfo = async (req, res) => {
  console.log("get user info called")
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error getting user info", error: error.message });
  }
};

