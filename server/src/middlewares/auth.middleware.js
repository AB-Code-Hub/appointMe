import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { JWT_SECRET } from "../config/env.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

const protect = asyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies?.accessToken;


  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);

      req.user = await User.findById(decoded.userId).select("-password");

      if (req.user) {
        next();
      } else {
        throw new ApiError(401, "Not Authorized, user not found");
      }
    } catch (error) {
      console.error(error);
      throw new ApiError(401, "Not Authorized, token failed");
    }
  } else {
    throw new ApiError(401, "Not authorized, no token ");
  }


});

export default protect;
