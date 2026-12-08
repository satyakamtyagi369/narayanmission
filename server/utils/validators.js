// Server-side validation. Client-side checks are only a convenience.

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const MAX_APPOINTMENT_DAYS_AHEAD = 90;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000; // Dates are judged in India Standard Time.

const TIME_SLOTS = ['morning', 'afternoon', 'evening', 'no-preference'];
const CATEGORIES = ['general-enquiry', 'chronic-condition', 'acute-illness', 'women-health', 'child-health', 'other'];

function normaliseBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return {};
  return body;
}

// Strip control characters. Single-line fields also lose line breaks, which
// prevents header injection in email subjects.
function clean(value, { multiline = false } = {}) {
  if (typeof value !== 'string') return '';
  let v = value.replace(CONTROL_RE, '');
  v = multiline ? v.replace(/\r\n?/g, '\n') : v.replace(/[\r\n\t]+/g, ' ');
  return v.trim();
}

function isHoneypotFilled(body) {
  return typeof body.website === 'string' && body.website.trim() !== '';
}

function validateDate(value) {
  if (!DATE_RE.test(value)) return 'Please choose a valid date.';
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return 'Please choose a valid date.';
  }
  const nowIst = new Date(Date.now() + IST_OFFSET_MS);
  const today = new Date(Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate()));
  if (date < today) return 'The preferred date cannot be in the past.';
  const maxDate = new Date(today.getTime() + MAX_APPOINTMENT_DAYS_AHEAD * 24 * 60 * 60 * 1000);
  if (date > maxDate) return `Please choose a date within the next ${MAX_APPOINTMENT_DAYS_AHEAD} days.`;
  return null;
}

function validateContact(rawBody) {
  const body = normaliseBody(rawBody);
  if (isHoneypotFilled(body)) return { isBot: true, errors: {}, data: {} };

  const data = {
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone),
    subject: clean(body.subject),
    message: clean(body.message, { multiline: true }),
  };
  const errors = {};

  if (!data.name) errors.name = 'Please enter your name.';
  else if (data.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!data.email) errors.email = 'Please enter your email address.';
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';

  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = 'Please enter a valid phone number, or leave this blank.';

  if (!data.subject) errors.subject = 'Please enter a subject.';
  else if (data.subject.length > 150) errors.subject = 'Subject must be 150 characters or fewer.';

  if (!data.message) errors.message = 'Please enter your message.';
  else if (data.message.length > 2000) errors.message = 'Message must be 2000 characters or fewer.';

  if (body.consent !== true) errors.consent = 'Please confirm consent so we can reply to you.';

  return { isBot: false, errors, data, hasErrors: Object.keys(errors).length > 0 };
}

function validateAppointment(rawBody) {
  const body = normaliseBody(rawBody);
  if (isHoneypotFilled(body)) return { isBot: true, errors: {}, data: {} };

  const data = {
    name: clean(body.name),
    phone: clean(body.phone),
    email: clean(body.email),
    preferredDate: clean(body.preferredDate),
    preferredTime: clean(body.preferredTime),
    enquiryCategory: clean(body.enquiryCategory) || 'not-specified',
  };
  const errors = {};

  if (!data.name) errors.name = 'Please enter your name.';
  else if (data.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!data.phone) errors.phone = 'Please enter a phone number.';
  else if (!PHONE_RE.test(data.phone)) errors.phone = 'Please enter a valid phone number.';

  if (data.email && (data.email.length > 254 || !EMAIL_RE.test(data.email))) {
    errors.email = 'Please enter a valid email address, or leave this blank.';
  }

  const dateError = data.preferredDate ? validateDate(data.preferredDate) : 'Please choose a preferred date.';
  if (dateError) errors.preferredDate = dateError;

  if (!TIME_SLOTS.includes(data.preferredTime)) errors.preferredTime = 'Please choose a preferred time of day.';

  if (data.enquiryCategory !== 'not-specified' && !CATEGORIES.includes(data.enquiryCategory)) {
    errors.enquiryCategory = 'Please choose a category from the list.';
  }

  if (body.consent !== true) errors.consent = 'Please confirm consent so we can contact you.';

  return { isBot: false, errors, data, hasErrors: Object.keys(errors).length > 0 };
}

module.exports = { validateContact, validateAppointment, clean };
