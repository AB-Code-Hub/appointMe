import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please provide username"],
      trim: true,
      unique: true,
    },

    password: {
      type: String,
      required: [true, "Please provide  a password"],
    },
  },
  { timestamps: true }
);


UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  
  const salt = await bcryptjs.genSalt(10);
  
  this.password = await bcryptjs.hash(this.password, salt);
  
  next();
});

UserSchema.methods.matchPassword = async function (entredPassword) {
    return await bcryptjs.compare(entredPassword, this.password)
  }
  
  const User = mongoose.model("User", UserSchema);
export default User;
