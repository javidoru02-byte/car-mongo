const { isValidObjectId } = require('mongoose');
const createError = require('http-errors');

module.exports = (req, res, next) => {
  if (!isValidObjectId(req.params.id)) {
    return next(createError(400, 'Invalid id'));
  }
  next();
};