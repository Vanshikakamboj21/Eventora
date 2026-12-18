
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../utils/email');

// Save contact message and send email
const createContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Save message in MongoDB
        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        // Send message to website owner's Gmail
        await sendContactEmail(name, email, subject, message);

        res.status(201).json({
            message: 'Your message has been sent successfully!',
            contact
        });

    } catch (error) {
        console.error('Contact error:', error);

        res.status(500).json({
            message: 'Message saved or email delivery failed. Please try again.'
        });
    }
};

module.exports = { createContact };
