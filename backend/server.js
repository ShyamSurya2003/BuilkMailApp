const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

require("dotenv").config();

const Email = require("./models/Email");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   MongoDB Connection
========================= */

mongoose.connect(process.env.MONGO_URI)

.then(() => {
    console.log("MongoDB Connected");
})

.catch((err) => {
    console.log(err);
});

/* =========================
   Nodemailer Setup
========================= */

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/* =========================
   Home Route
========================= */

app.get("/", (req, res) => {

    res.send("Backend Running");
});

/* =========================
   Send Bulk Emails
========================= */

app.post("/api/mail/send", async (req, res) => {

    const { subject, body, recipients } = req.body;

    try {

        /* Send Email */

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: recipients,

            subject: subject,

            text: body
        });

        /* Store in MongoDB */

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

/* =========================
   Fetch Email History
========================= */

app.get("/api/mail/history", async (req, res) => {

    try {

        const emails = await Email.find()
            .sort({ createdAt: -1 });

        res.status(200).json(emails);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Failed to Fetch Email History"
        });
    }
});

/* =========================
   Server
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});