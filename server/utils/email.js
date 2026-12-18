
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Booking Confirmation Email
const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking Confirmed: ${eventTitle}`,
            html: `
                <h2>Hi ${userName}!</h2>
                <p>Your booking for <strong>${eventTitle}</strong> is successfully confirmed.</p>
                <p>Thank you for choosing Eventora.</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully to', userEmail);

    } catch (error) {
        console.error('Error sending email:', error);
    }
};

// OTP Email
const sendOTPEmail = async (userEmail, otp, type) => {
    try {
        const title = type === 'account_verification'
            ? 'Verify your Eventora Account'
            : 'Eventora Booking Verification';

        const msg = type === 'account_verification'
            ? 'Please use the following OTP to verify your new Eventora account.'
            : 'Please use the following OTP to verify and confirm your event booking.';

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: title,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2>${title}</h2>
                    <p>${msg}</p>
                    <h1>${otp}</h1>
                    <p>This code expires in 5 minutes.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log(`OTP sent to ${userEmail} for ${type}`);

    } catch (error) {
        console.error('Error sending OTP email:', error);
    }
};

// Contact Us Email
const sendContactEmail = async (name, email, subject, message) => {

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `Eventora Contact Query: ${subject}`,
        text: `
New Contact Us Message

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
        `
    };

    await transporter.sendMail(mailOptions);

    console.log('Contact query email sent successfully');
};

module.exports = {
    sendBookingEmail,
    sendOTPEmail,
    sendContactEmail
};
