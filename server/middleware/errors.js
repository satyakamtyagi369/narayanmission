function notFound(req, res) {
  res.status(404).json({ ok: false, message: 'Endpoint not found.' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: 'The request is too large.' });
  }
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({ ok: false, message: 'The request body is malformed.' });
  }
  // Log only the error type, never request bodies.
  console.error('Unhandled server error:', err.name || 'Error');
  return res.status(err.status || 500).json({
    ok: false,
    message: 'Something went wrong. Please try again later.',
  });
}

module.exports = { notFound, errorHandler };
