import express from 'express'
import { checkAuth, loginUser, logoutUser } from '../controllers/auth.controller.js'
const router = express.Router()


router.route('/login').post(loginUser)
router.route('/logout').post(logoutUser)
router.route('/check').get(checkAuth)

export default router