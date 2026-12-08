const { validateContact, validateAppointment } = require('../utils/validators');
const { sendMail } = require('../services/mailer');

const GENERIC_FAILURE =
  'We could not send your request right now. Please try again later, or contact the hospital by phone.';

// Logs only the error code, never form content or addresses.
function logDeliveryFailure(kind, err) {
  console.error(`Form delivery failed (${kind}):`, err.code || err.name || 'unknown');
}

async function handleContact(req, res) {
  const result = validateContact(req.body);

  if (result.isBot) {
    return res.status(200).json({ ok: true, message: 'Thank you. Your message has been received.' });
  }
  if (result.hasErrors) {
    return res.status(400).json({ ok: false, message: 'Please correct the highlighted fields.', errors: result.errors });
  }

  const d = result.data;
  try {
    await sendMail({
      subject: `[Website enquiry] ${d.subject}`,
      replyTo: d.email,
      text: [
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Phone: ${d.phone || 'not provided'}`,
        '',
        'Message:',
        d.message,
      ].join('\n'),
    });
  } catch (err) {
    logDeliveryFailure('contact', err);
    return res.status(502).json({ ok: false, message: GENERIC_FAILURE });
  }

  return res.status(200).json({
    ok: true,
    message: 'Thank you. Your message has been sent. The hospital team will reply as soon as possible.',
  });
}

async function handleAppointment(req, res) {
  const result = validateAppointment(req.body);

  if (result.isBot) {
    return res.status(200).json({ ok: true, message: 'Thank you. Your request has been received.' });
  }
  if (result.hasErrors) {
    return res.status(400).json({ ok: false, message: 'Please correct the highlighted fields.', errors: result.errors });
  }

  const d = result.data;
  try {
    await sendMail({
      subject: `[Appointment request] ${d.preferredDate} (${d.preferredTime})`,
      replyTo: d.email || undefined,
      text: [
        'NEW APPOINTMENT REQUEST (not a confirmed appointment; please call the patient to confirm)',
        '',
        `Name: ${d.name}`,
        `Phone: ${d.phone}`,
        `Email: ${d.email || 'not provided'}`,
        `Preferred date: ${d.preferredDate}`,
        `Preferred time: ${d.preferredTime}`,
        `Enquiry category: ${d.enquiryCategory}`,
      ].join('\n'),
    });
  } catch (err) {
    logDeliveryFailure('appointment', err);
    return res.status(502).json({ ok: false, message: GENERIC_FAILURE });
  }

  return res.status(200).json({
    ok: true,
    message:
      'Thank you. Your request has been received. This is not a confirmed appointment; the hospital will contact you to confirm.',
  });
}

module.exports = { handleContact, handleAppointment };
