const multer = require('multer');

// Catches multer errors (bad file type, too large) and any other errors
function errorHandler(err, req, res, next) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'Image is too large. Max size is 5MB.' });
    }
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err && err.message && err.message.includes('Only image files')) {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err) {
    console.error('Unhandled error:', err.message);
    return res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }

  next();
}

// 404 handler for unknown routes
function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Route not found.' });
}

module.exports = { errorHandler, notFound };
