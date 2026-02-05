import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    profilePic: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: [true, "user name is required"],
      trim: true,
      unique: [true, "username already exist"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      trim: true,
      unique: [true, "email already exist"],
      lowercase : true
    },
    password: {
        type: String,
        required : [true,"Password is required"],
        minlength :[8,"password must be atleast 8 characters"],
        select: false //do not return password by defauly

    },
    dob : {
        type: Date,
        required: false
    },
    age:{
        type:Number,
        min:0
    },
    isActive: {
        type: Boolean,
        default: false
    },
    hobbies: {
        type : [String],
        default: []
    },
    Roles : {
        type : String,
        enum: ["user","admin","manager","moderator"],
        default: "user"
    }
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User",userSchema)

export default User

