const express = require("express");
const nodemailer = require("nodemailer");
const Email = require("../models/Email");

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

router.post("/send", async (req, res) => {

    const { subject, body, recipients } = req.body;

    try {

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: recipients,
            subject: subject,
            text: body
        });

        const newEmail = new Email({
            subject,
            body,
            recipients,
            status: "Sent"
        });

        await newEmail.save();

        res.status(200).json({
            message: "Emails Sent Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to Send Emails"
        });
    }
});

module.exports = router;