import nodemailer from 'nodemailer';
import { EMAIL_HOST, EMAIL_PASS, EMAIL_PORT, EMAIL_USER } from '../config/env.js';

const sendEmail = async (options) => {
    // 1. Create a transporter object using SMTP transport
    const transporter = nodemailer.createTransport({
        host: EMAIL_HOST,
        port: EMAIL_PORT,
        secure: false, // true for 465, false for other ports like 587
        auth: {
            user: EMAIL_USER,
            pass: EMAIL_PASS,
        },
    });

    // 2. Define the email options
    const mailOptions = {
        from: `Your Clinic Name <${EMAIL_USER}>`, // sender address
        to: options.to,
        subject: options.subject,
        html: options.html,
        // html: options.html // We can add HTML content later
    };

    // 3. Send the email
    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent successfully to ${options.to}`);
    } catch (error) {
        console.error(`Error sending email to ${options.to}:`, error);
        // In a real app, you might want to add more robust error handling here,
        // like sending the error to a logging service.
    }
};

export {sendEmail}