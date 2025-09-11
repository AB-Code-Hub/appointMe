import { JWT_EXPIRE, JWT_SECRET, NODE_ENV } from "../config/env.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginUserValidation } from "../validation/user.validation.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, JWT_SECRET, {
    expiresIn: JWT_EXPIRE,
  });

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: NODE_ENV === "production" ? "none" : "lax",
    maxAge: 72 * 60 * 60 * 1000, // 3 day in miliseconds
  });

  return token;
};

const loginUser = asyncHandler(async (req, res) => {
  const { error } = loginUserValidation(req.body);

  if (error) {
    throw new ApiError(401, error.details[0].message);
  }

  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (!(await user.matchPassword(password))) {
    throw new ApiError(401, "Invalid credentials");
  }

  generateToken(res, user?._id);

  const userData = {
    _id: user._id,
    username: user.username,
    email: user.email,
    cretedAt: user.createdAt,
    updatedAt: user.updatedAt,
  };

  return res
    .status(200)
    .json(new ApiResponse(200, userData, "Login successful"));
});

const logoutUser = asyncHandler(async (req, res) => {
  res.cookie("accessToken", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  return res.status(200).json(new ApiResponse(200, [], "Logout successful"));
});

const checkAuth = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user?._id).select("-password");
  console.log(user);
  if (user) {
    return res
      .status(200)
      .json(new ApiResponse(200, user, "Authenticated successfully"));
  } else {
    return res
      .status(401)
      .json(new ApiResponse(401, null, "Not authenticated"));
  }
});

export { loginUser, logoutUser, checkAuth };
