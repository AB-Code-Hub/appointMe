import Appointment from "../models/appointment.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { appointmenntByDateValidation, createAppointmentValidation } from "../validation/appointment.validation.js";
import mongoose from "mongoose";

const getAppointmentsByDate = asyncHandler(async (req, res) => {
  const { error } = appointmenntByDateValidation(req.query);

  if (error) {
    throw new ApiError(400, error.details[0].message);
  }

  const { date } = req.query;

  const startDate = new Date(date);

  startDate.setUTCHours(0, 0, 0, 0);

  const endDate = new Date(date);
  endDate.setUTCHours(23, 59, 59, 999);

  const appointments = await Appointment.find({
    date: { $gte: startDate, $lte: endDate },
  });

  if (!appointments) {
    throw new ApiError(404, "can't find appointments");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, appointments, "Appointments fetched successfully")
    );
});


const createAppointment = asyncHandler(async (req, res) => {

    const {error} = createAppointmentValidation(req.body)

    if(error)
    {
        throw new ApiError(401, error.details[0].message)
    }
    
    const { date, timeSlot, clientName, clientEmail } = req.body;

    

    const existingAppointment = await Appointment.findOne({date, timeSlot})

    if(existingAppointment)
    {
        throw new ApiError(409, "Appointment already existsThis time slot is no longer available. Please select another time.")
    }

    const appointment = await Appointment.create({
        date,
        timeSlot,
        clientName,
        clientEmail
    })

    if(!appointment)
    {
        throw new ApiError(500, "Something went wrong when creating an appointment")
    }

    return res
    .status(201)
    .json(
        new ApiResponse(201, appointment, "Appointment created successfully")
    );
})

const deleteAppointment = asyncHandler(async (req, res) => {

  const {id} = req.params;

  if(!mongoose.Types.ObjectId.isValid(id))
  {
    throw new ApiError(400, "Invalid appointment id")
  }

  const appointment = await Appointment.findById(id)

  if(!appointment)
  {
    throw new ApiError(404, "Appointment not found")
  }
  
  await appointment.deleteOne()
  return res
  .status(200)
  .json(new ApiResponse(200, null, "Appointment cancelled successfully"))

})

const blockTimeSlot = asyncHandler(async (req, res) => {
  const {date, timeSlot} = req.body

  if(!date || !timeSlot)
  {
    throw new ApiError(400, "Date and time slot are required")
  }
  
  const existingAppointment = await Appointment.findOne({date, timeSlot})

  if(existingAppointment)
  {
    throw new ApiError(409, "This time slot is already booked or blocked. Please select another time.")
  }

  const blockedSlot  = await Appointment.create({
    date,
    timeSlot,
    clientName: "Admin Blocked",
    clientEmail: "blocked@system.com",
    status: 'blocked'
  })

  return res
  .status(201)
  .json(new ApiResponse(201, blockedSlot, "Time slot blocked successfully"))

})

export {createAppointment, getAppointmentsByDate, deleteAppointment, blockTimeSlot}