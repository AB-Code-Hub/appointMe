import Availability from "../models/Availability.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getAvailability = asyncHandler(async (req, res) => {
  const availability = await Availability.find({});

  if (!availability) {
    return res
      .status(200)
      .json(new ApiResponse(200, [], "Availability not found"));
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, availability, "Availability fetched successfully")
    );
});

const updateAvailability = asyncHandler(async (req, res) => {
  const newAvailability = req.body

  if(!Array.isArray(newAvailability))
  {
    throw new ApiError(400, "Request body must be an array of availability objects")
  }

  await Availability.deleteMany({})

 const insetedData =  await Availability.insertMany(newAvailability)

 if(!insetedData)
 {
    throw new ApiError(500, "Something went wrong when updating availability")
 }

 return res
 .status(200)
 .json(new ApiResponse(200, insetedData, "Availability updated successfully"))

  
    
})

export { getAvailability, updateAvailability };
