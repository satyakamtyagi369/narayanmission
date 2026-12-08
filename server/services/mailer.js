const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST) throw new Error('SMTP_HOST is not configured');

  const port = Number(SMTP_PORT) || 587;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
  return transporter;
}

// The sender is always the configured, verified MAIL_FROM address. The visitor's
// address is used only as replyTo, after validation.
async function sendMail({ subject, text, replyTo }) {
  const from = process.env.MAIL_FROM;
  const to = process.env.HOSPITAL_EMAIL;
  if (!from || !to) throw new Error('MAIL_FROM or HOSPITAL_EMAIL is not configured');

  return getTransporter().sendMail({
    from,
    to,
    replyTo,
    subject,
    text,
  });
}

module.exports = { sendMail };
