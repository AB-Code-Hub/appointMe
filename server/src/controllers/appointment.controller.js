import { text } from "express";
import { ADMIN_EMAIL } from "../config/env.js";
import Appointment from "../models/appointment.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendEmail } from "../utils/eamilServeice.js";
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




// Client confirmation email
sendEmail({
  to: clientEmail,
  subject: "✅ Your Appointment Confirmation - We're Excited to See You!",
  html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Appointment Confirmation</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 28px;">Appointment Confirmed!</h1>
    </div>
    
    <div style="background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <p style="font-size: 16px; margin-bottom: 20px;">Dear <strong>${clientName}</strong>,</p>
        
        <p style="font-size: 16px;">Thank you for booking your appointment with us. We have reserved the following time for you:</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; margin: 25px 0;">
            <div style="display: flex; align-items: center; margin-bottom: 10px;">
                <span style="background: #667eea; color: white; padding: 8px 12px; border-radius: 6px; margin-right: 10px;">📅</span>
                <span style="font-weight: bold; font-size: 16px;">${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div style="display: flex; align-items: center;">
                <span style="background: #667eea; color: white; padding: 8px 12px; border-radius: 6px; margin-right: 10px;">⏰</span>
                <span style="font-weight: bold; font-size: 16px;">${timeSlot}</span>
            </div>
        </div>

        <div style="background: #e7f3ff; padding: 20px; border-radius: 8px; border: 1px dashed #667eea; margin: 25px 0;">
            <h3 style="color: #2c5282; margin-top: 0;">📍 Location & Preparation</h3>
            <p style="margin-bottom: 10px; font-size: 14px;">
                <strong>Address:</strong> 123 Medical Center Drive, Healthcare City, HC 12345<br>
                <strong>Please bring:</strong> Your ID and insurance card<br>
                <strong>Arrive:</strong> 15 minutes before your scheduled time
            </p>
        </div>

        <p style="font-size: 16px;">We look forward to providing you with exceptional care and service.</p>
        
        <p style="font-size: 16px;">
            Warm regards,<br>
            <strong>The Team at Premier Medical Clinic</strong><br>
            <span style="color: #667eea;">📞 (555) 123-4567</span><br>
            <span style="color: #667eea;">🌐 www.premiermedicalclinic.com</span>
        </p>
        
        <div style="border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; text-align: center;">
            <p style="font-size: 12px; color: #718096;">
                Need to reschedule or cancel? Please contact us at least 24 hours in advance.<br>
                This email was sent automatically. Please do not reply to this message.
            </p>
        </div>
    </div>
</body>
</html>
  `
});

// Admin notification email
sendEmail({
  to: ADMIN_EMAIL,
  subject: "📋 New Appointment Booking - Action Required",
  html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Appointment Notification</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 25px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 24px;">New Appointment Booked! 🎯</h1>
    </div>
    
    <div style="background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <p style="font-size: 16px; margin-bottom: 25px;">Hello Team,</p>
        
        <p style="font-size: 16px; color: #059669; font-weight: bold;">A new appointment has been successfully booked through our online system.</p>
        
        <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981; margin: 20px 0;">
            <h3 style="color: #065f46; margin-top: 0; border-bottom: 1px solid #d1fae5; padding-bottom: 10px;">Appointment Details</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px 0; color: #374151; width: 30%;"><strong>👤 Client Name:</strong></td>
                    <td style="padding: 8px 0; color: #111827;">${clientName}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; color: #374151;"><strong>📧 Email:</strong></td>
                    <td style="padding: 8px 0; color: #111827;">${clientEmail}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; color: #374151;"><strong>📅 Date:</strong></td>
                    <td style="padding: 8px 0; color: #111827;">${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; color: #374151;"><strong>⏰ Time Slot:</strong></td>
                    <td style="padding: 8px 0; color: #111827; font-weight: bold;">${timeSlot}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; color: #374151;"><strong>🆔 Reference:</strong></td>
                    <td style="padding: 8px 0; color: #111827;">#${Math.random().toString(36).substr(2, 9).toUpperCase()}</td>
                </tr>
            </table>
        </div>

        <div style="background: #fffbeb; padding: 20px; border-radius: 8px; border: 1px solid #fcd34d; margin: 25px 0;">
            <h3 style="color: #92400e; margin-top: 0;">✅ Action Items</h3>
            <ul style="margin: 0; padding-left: 20px;">
                <li>Confirm appointment in the system</li>
                <li>Prepare patient file if new client</li>
                <li>Send reminder 24 hours before appointment</li>
            </ul>
        </div>

        <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.ADMIN_URL || 'https://yourclinic.com/admin'}" style="background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                📋 View in Admin Dashboard
            </a>
        </div>

        <div style="border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px;">
            <p style="font-size: 12px; color: #718096; text-align: center;">
                This is an automated notification. Please do not reply to this email.<br>
                System generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
            </p>
        </div>
    </div>
</body>
</html>
  `
});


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