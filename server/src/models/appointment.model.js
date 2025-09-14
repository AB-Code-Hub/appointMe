import mongoose from "mongoose";

const AppointSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: [true, "Date is required"],
    },

    timeSlot: {
      type: String,
      required: [true, "TimeSlots is required"],
    },

    clientName: {
      type: String,
      required: [true, "Please provide client name"],
      trim: true,
    },

    clientEmail: {
      type: String,
      required: [true, "Please provide client email"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["confirmed", "blocked"], // Can only be one of these values
      default: "confirmed",
    },

       cancellation_token: {
        type: String,
        required: true,
        unique: true, // Ensures no two appointments can have the same token
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", AppointSchema);

export default Appointment;
