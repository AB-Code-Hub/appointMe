import express from 'express'
import { getAppointmentsByDate, createAppointment, blockTimeSlot, deleteAppointment } from '../controllers/appointment.controller.js'
import protect from '../middlewares/auth.middleware.js'
const router = express.Router()


router.route('/')
.get(getAppointmentsByDate)
.post(createAppointment)


router.route('/block').post(protect, blockTimeSlot)
router.route('/:id').delete(protect, deleteAppointment)

export default router