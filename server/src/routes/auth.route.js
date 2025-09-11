import express from 'express'
import { checkAuth, loginUser, logoutUser } from '../controllers/auth.controller.js'
import protect from '../middlewares/auth.middleware.js'
const router = express.Router()


router.route('/login').post(loginUser)
router.route('/logout').post(protect,logoutUser)
router.route('/check').get(protect, checkAuth)

export default router