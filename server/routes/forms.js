const express = require('express');
const rateLimit = require('express-rate-limit');
const { handleContact, handleAppointment } = require('../controllers/formsController');

const router = express.Router();

// Per-IP limit on form submissions. Uses in-memory storage, which works for a
// single Node process. For multiple instances, pass a shared store (for example
// rate-limit-redis) to express-rate-limit.
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many submissions from this device. Please try again later.' },
});

router.post('/contact', formLimiter, handleContact);
router.post('/appointment', formLimiter, handleAppointment);

module.exports = router;
