const nodeMailer = require("nodemailer");

const sendEmail = async (options) => {
  const transporter = nodeMailer.createTransport({
    service: process.env.SMPT_SERVICE, 
    auth: {
      user: process.env.SMPT_MAIL,
      pass: process.env.SMPT_PASSWORD,  
    },
  });

  const mailOptions = {
    from: `CampusLink 🔒 <${process.env.SMPT_MAIL}>`, // More professional From
    to: options.email,
    subject: options.subject,
    html: options.html || `<p>${options.message}</p>`, // Prefer HTML if provided
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
