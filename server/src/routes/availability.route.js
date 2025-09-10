import express from 'express'
import { getAvailability } from '../controllers/availability.controller.js'
const router = express.Router()

router.route('/').get(getAvailability)

export default router