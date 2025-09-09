import Availability from "../models/Availability.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const getAvailability = asyncHandler(async (req, res) => {

    const availability = await Availability.find({});

    if(!availability)
    {
        return res
        .status(200)
        .json(new ApiResponse(200, [], "Availability not found"));
    }

    return res
    .status(200)
    .json(new ApiResponse(200, availability, "Availability fetched successfully"));
        
})

export {getAvailability}