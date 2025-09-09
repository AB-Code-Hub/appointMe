import express from 'express'
import { getAppointmentsByDate, createAppointment } from '../controllers/appointment.controller.js'
const router = express.Router()


router.route('/')
.get(getAppointmentsByDate)
.post(createAppointment)

export default router