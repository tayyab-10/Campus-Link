const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.com",
      port: 465,         // SSL
      secure: true,
      auth: {
        user: process.env.SMPT_MAIL,       // no-reply@campus-link.app
        pass: process.env.SMPT_PASSWORD,
      },
    });

    const mailOptions = {
      from: `CampusLink <${process.env.SMPT_MAIL}>`, // ❌ remove emojis from FROM
      to: options.email,
      subject: options.subject,
      html: options.html || `<p>${options.message}</p>`,
      text: options.message,
      replyTo: process.env.SMPT_MAIL,
      
      headers: {
        "X-Mailer": "CampusLink Mailer", // helps identify legit sender
        "List-Unsubscribe": `<mailto:support@campus-link.app>`, // compliance
        "Precedence": "bulk", // useful if sending invitations/newsletters
        "Message-ID": `<${Date.now()}@campus-link.app>`, // aligns with domain
      },
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Email send error:", error);
    throw error;
  }
};

module.exports = sendEmail;
