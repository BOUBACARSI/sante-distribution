require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

app.post('/send', async (req, res) => {
    const { to, subject, html } = req.body;

    try {
        await transporter.sendMail({
            from: `"Système Santé" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });
        res.json({ success: true });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = 3004;
app.listen(PORT, () => console.log(`✅ Email service running on port ${PORT}`));
