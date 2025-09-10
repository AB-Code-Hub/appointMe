// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');
// const Availability = require('./models/AvailabilityModel');

import mongoose from "mongoose";
import dotenv from 'dotenv'
import connectDB from "./src/config/db.js";
import Availability from "./src/models/Availability.model.js";
import User from "./src/models/user.model.js";


dotenv.config();
connectDB();

const sampleAvailability = [
    {
        dayOfWeek: 'Monday',
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        breakTimes: [{ start: '13:00', end: '14:00' }],
    },
    {
        dayOfWeek: 'Tuesday',
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        breakTimes: [{ start: '13:00', end: '14:00' }],
    },
    {
        dayOfWeek: 'Wednesday',
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        breakTimes: [{ start: '13:00', end: '14:00' }],
    },
    {
        dayOfWeek: 'Thursday',
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        breakTimes: [{ start: '13:00', end: '14:00' }],
    },
    {
        dayOfWeek: 'Friday',
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        breakTimes: [{ start: '12:00', end: '13:00' }],
    },
    {
        dayOfWeek: 'Saturday',
        startTime: '10:00',
        endTime: '14:00',
        isAvailable: true,
        breakTimes: [],
    },
    {
        dayOfWeek: 'Sunday',
        isAvailable: false,
    },
];

const importData = async () => {
    try {
        // Clear existing data to prevent duplicates
        await Availability.deleteMany();
        await User.deleteMany();
        await Availability.insertMany(sampleAvailability);

        await User.create({
            username: 'admin',
            password: '123456'
        })
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};

// To run this script, call `node server/seeder.js` from your project root.
importData();