const yup = require('yup');
const mongoose = require('mongoose');
const { MulterError } = require('multer');

module.exports.yupErrorHandler = (err, req, res, next) => {
  if (err instanceof yup.ValidationError) {
    return res.status(400).json({ errors: err.errors });
  }
  next(err);
};

module.exports.mongooseErrorHandler = (err, req, res, next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ errors });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ errors: [`Invalid value for ${err.path}`] });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    return res.status(409).json({ errors: [`${field || 'Value'} already exists`] });
  }
  next(err);
};

module.exports.multerErrorHandler = (err, req, res, next) => {
  if (err instanceof MulterError) {
    return res.status(400).json({ errors: [err.message] });
  }
  next(err);
};

module.exports.errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) {
    console.error(err);
  }
  res.status(status).json({ errors: [status === 500 ? 'Server error' : err.message] });
};