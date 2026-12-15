//ushes
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON format' });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid data format' });
  }

  res.status(500).json({
    message: 'Internal Server Error. Something went wrong on the server.',
  });
};

module.exports = errorHandler;
