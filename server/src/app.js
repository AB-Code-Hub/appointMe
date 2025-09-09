import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(express.json())

app.use('/test', (req, res) => {
    return res.send("Appointment Booking API is Working")
})

export {app}