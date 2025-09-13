import mongoose from "mongoose";

const AvailabilitySchema = new mongoose.Schema(
  {
    dayOfWeek: {
      type: String,
      required: true,
      enum: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
    },
    startTime: {
      type: String,
      // required: true,
    },

    endTime: {
      type: String,
      // required: true,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    breakTimes: [
      {
        start: { type: String, required: true },
        end: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

const Availability = mongoose.model("Availability", AvailabilitySchema);

export default Availability;
