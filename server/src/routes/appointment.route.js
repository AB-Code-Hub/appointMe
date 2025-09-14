import express from 'express'
import { getAppointmentsByDate, createAppointment, blockTimeSlot, deleteAppointment, cancelAppointmentByToken, getAppointmentByToken } from '../controllers/appointment.controller.js'
import protect from '../middlewares/auth.middleware.js'
const router = express.Router()


router.route('/')
.get(getAppointmentsByDate)
.post(createAppointment)

router.get('/verify/:token', getAppointmentByToken)
router.delete('/cancel/:token', cancelAppointmentByToken)
 

router.route('/block').post(protect, blockTimeSlot)
router.route('/:id').delete(protect, deleteAppointment)

export default router