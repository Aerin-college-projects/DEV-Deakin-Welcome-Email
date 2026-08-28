const cors = require("cors");
const express = require("express");
const sgMail = require("@sendgrid/mail");

require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static(".."));
app.use(cors());

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.post("/subscribe", async (req, res) => {

    const email = req.body.email;

    console.log("Subscriber:", email);

    const message = {
        to: email,
        from: process.env.SENDGRID_FROM_EMAIL,
        subject: "Welcome to DEV@Deakin!",
        text: "Welcome to DEV@Deakin! Thank you for subscribing!"
    };

    const response = await sgMail.send(message);

    console.log("Welcome email sent!");
    console.log("Status:", response[0].statusCode);

    res.status(201).send("Welcome email sent!");

});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running");
});
