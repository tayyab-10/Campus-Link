const nodemailer = require("nodemailer");

const queue = [];
let isProcessing = false;

const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (queue.length > 0) {
    const emailTask = queue.shift();
    try {
      await sendEmailDirect(emailTask.options);
      console.log("Queued email sent successfully");
    } catch (error) {
      console.error("Failed to send queued email:", error);
      // Optional: Requeue or log to database
    }
  }

  isProcessing = false;
};

const sendEmail = (options) => {
  queue.push({ options, timestamp: Date.now() });
  processQueue(); // Start processing if not already
};

const sendEmailDirect = async (options) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.zoho.com",
    port: 465, // SSL
    secure: true,
    auth: {
      user: process.env.SMPT_MAIL,
      pass: process.env.SMPT_PASSWORD,
    },
  });

  const mailOptions = {
    from: `CampusLink <${process.env.SMPT_MAIL}>`,
    to: options.email,
    subject: options.subject,
    html: options.html || `<p>${options.message}</p>`,
    text: options.message,
    replyTo: process.env.SMPT_MAIL,
    headers: {
      "X-Mailer": "CampusLink Mailer",
      "List-Unsubscribe": `<mailto:support@campus-link.app>`,
      "Precedence": "bulk",
      "Message-ID": `<${Date.now()}@campus-link.app>`,
    },
  };

  await transporter.sendMail(mailOptions);
};

module.exports =  sendEmail ;
