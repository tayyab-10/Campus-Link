const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.com",       // Zoho SMTP host
      port: 465,                   // SSL
      secure: true,                // true for port 465, false for 587
      auth: {
        user: process.env.SMPT_MAIL,      // no-reply@campus-link.app
        pass: process.env.SMPT_PASSWORD,  
      },
    });

    const mailOptions = {
      from: `CampusLink 🔒 <${process.env.SMPT_MAIL}>`,
      to: options.email,
      subject: options.subject,
      html: options.html || `<p>${options.message}</p>`,
      text: options.message,
      replyTo: process.env.SMPT_MAIL,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Email send error:", error); // Add this line
    throw error; // Rethrow for your controller to catch and respond
  }
};

module.exports = sendEmail;
