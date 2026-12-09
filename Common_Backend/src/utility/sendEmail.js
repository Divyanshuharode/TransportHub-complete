const transporter = require("../config/mail.config");

const sendEmail = async (to, subject, message) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html: message
        });

        console.log("Email sent successfully");

    } catch (error) {
        console.log("Email Error:", error.message);
        throw error;
    }
};

module.exports = sendEmail;