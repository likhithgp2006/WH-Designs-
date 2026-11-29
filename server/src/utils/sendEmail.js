const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html, text }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('[Email Service] Email credentials not configured in .env. Mocking email delivery:');
    console.log(`[To]: ${to}`);
    console.log(`[Subject]: ${subject}`);
    console.log(`[Body]: ${text || html}`);
    return { success: true, mocked: true };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"WH Designs" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log('[Email Service] Email sent successfully:', info.messageId);
  return info;
};

module.exports = sendEmail;
