const transporter = require('../services/email.service.js')

const sendEmail = async ({to, subject, html}) => {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        html
    });
};

module.exports = sendEmail;