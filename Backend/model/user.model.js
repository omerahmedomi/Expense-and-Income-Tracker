import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim:true, required: [true,'Full Name is required'] },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please fill a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8
    },
    profileImageUrl: { type: String, default: null },
  },
  {timestamps:true }
);

const User = mongoose.model('User',userSchema)

export default User