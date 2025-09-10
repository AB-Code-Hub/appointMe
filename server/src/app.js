import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from "cookie-parser"
import { errorHandler } from './middlewares/error.middleware.js'
import availabilityRouter from './routes/availability.route.js'
import appointmentRouter from './routes/appointment.route.js'
import authRouter from './routes/auth.route.js'

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(express.json())

// app.use('/test', (req, res) => {
//     return res.send("Appointment Booking API is Working")
// })

app.use('/api/v1/availability', availabilityRouter)
app.use('/api/v1/appointments', appointmentRouter)
app.use('/api/v1/auth', authRouter)


app.use(errorHandler)

export {app}