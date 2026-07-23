// utils/sendEmail.js
const sgMail = require("@sendgrid/mail");

// Set API key once at startup
sgMail.setApiKey(process.env.SEND_GRID_API_KEY);

/**
 * Send an email using SendGrid
 * @param {Object} options
 * @param {string} options.email   - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.message - Plain text message
 * @param {string} [options.html]  - Optional HTML message
 * @returns {Promise<void>}
 */
const sendEmail = async (options) => {
  const textContent =
    options.message?.trim() || "CampusLink Notification";
  const htmlContent =
    options.html?.trim() || `<p>${textContent}</p>`;

  const msg = {
    to: options.email,
    from: "no-reply@campus-link.app", // ✅ must be a verified sender/domain
    subject: options.subject,
    text: textContent,
    html: htmlContent,
    headers: {
      "X-Mailer": "CampusLink Mailer",
      "List-Unsubscribe": "<mailto:support@campus-link.app>",
      "Precedence": "bulk",
      "Message-ID": `<${Date.now()}@campus-link.app>`,
    },
  };

  // Send email
  await sgMail.send(msg);
};

module.exports = sendEmail;
