import express from 'express'
import { getAvailability, updateAvailability } from '../controllers/availability.controller.js'
import protect from '../middlewares/auth.middleware.js'
const router = express.Router()

router.route('/').get(getAvailability)

router.route('/').put(protect, updateAvailability)

export default router