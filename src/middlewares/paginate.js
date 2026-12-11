const yup = require("yup");

const PAGINATION_SCHEMA = yup.object({
  page: yup.number().integer().min(1).default(1),
  limit: yup.number().integer().min(1).max(50).default(10),
});

module.exports.paginate = async (req, res, next) => {
  try {
    const { page, limit } = await PAGINATION_SCHEMA.validate(req.query);
    req.pagination = { page, limit, skip: (page - 1) * limit };
    next();
  } catch (error) {
    next(error);
  }
};
