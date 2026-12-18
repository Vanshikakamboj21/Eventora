
const dotenv = require('dotenv');
const { BrevoClient } = require('@getbrevo/brevo');

dotenv.config();

// Check required environment variables
if (!process.env.BREVO_API_KEY) {
    throw new Error('BREVO_API_KEY is missing from environment variables');
}

if (!process.env.EMAIL_USER) {
    throw new Error('EMAIL_USER is missing from environment variables');
}

// Initialize Brevo
const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY
});

// Verified sender email configured in Brevo
const sender = {
    name: 'Eventora',
    email: process.env.EMAIL_USER
};

// Common email sending function
const sendEmail = async (to, subject, html, replyTo) => {
    try {
        if (!to) {
            throw new Error('Recipient email address is required');
        }

        const emailData = {
            sender,
            to: [{ email: to }],
            subject,
            htmlContent: html
        };

        if (replyTo) {
            emailData.replyTo = { email: replyTo };
        }

        const result =
            await brevo.transactionalEmails.sendTransacEmail(emailData);

        console.log('Email sent successfully:', result.messageId);

        return result;

    } catch (error) {
        console.error('Brevo email error:', {
            message: error.message,
            status: error.status || error.response?.status,
            response: error.response?.body || error.response?.data
        });

        throw error;
    }
};

// Booking Confirmation Email
const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    return sendEmail(
        userEmail,
        `Booking Confirmed: ${eventTitle}`,
        `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Hi ${userName}!</h2>

            <p>
                Your booking for
                <strong>${eventTitle}</strong>
                has been successfully confirmed.
            </p>

            <p>Thank you for choosing Eventora!</p>

            <h3>Team Eventora</h3>
        </div>
        `
    );
};

// OTP Verification Email
const sendOTPEmail = async (userEmail, otp, type) => {

    const isAccountVerification = type === 'account_verification';

    const title = isAccountVerification
        ? 'Verify Your Eventora Account'
        : 'Eventora Booking Verification';

    const message = isAccountVerification
        ? 'Please use the following OTP to verify your Eventora account.'
        : 'Please use the following OTP to verify and confirm your event booking.';

    return sendEmail(
        userEmail,
        title,
        `
        <div style="
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 30px;
            background-color: #f8f9fa;
            border-radius: 10px;
        ">
            <h2 style="color: #333;">${title}</h2>

            <p style="font-size: 16px; color: #555;">
                ${message}
            </p>

            <h1 style="
                font-size: 36px;
                letter-spacing: 8px;
                color: #6c4ce3;
                margin: 25px 0;
            ">
                ${otp}
            </h1>

            <p style="color: #777;">
                This OTP expires in 5 minutes.
            </p>

            <p style="font-size: 13px; color: #999;">
                If you did not request this code, please ignore this email.
            </p>

            <h3 style="color: #333;">Team Eventora</h3>
        </div>
        `
    );
};

// Contact Us Email
const sendContactEmail = async (name, email, subject, message) => {
    return sendEmail(
        process.env.EMAIL_USER,
        `Eventora Contact Query: ${subject}`,
        `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>New Contact Us Message</h2>

            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>

            <p><strong>Message:</strong></p>
            <p>${message}</p>
        </div>
        `,
        email
    );
};

// Export functions
module.exports = {
    sendBookingEmail,
    sendOTPEmail,
    sendContactEmail
};
