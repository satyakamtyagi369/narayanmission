// Startup checks only. Never print secret values.
function checkConfig() {
  const required = ['SMTP_HOST', 'MAIL_FROM', 'HOSPITAL_EMAIL'];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) {
    console.warn(
      `[config] Missing environment variables: ${missing.join(', ')}. ` +
        'Form submissions will fail until they are set in .env.'
    );
  }
}

module.exports = { checkConfig };
