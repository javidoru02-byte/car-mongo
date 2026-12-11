const { Router } = require("express");
const validateId = require("../middlewares/validateId");
const { validateBody } = require("../middlewares/validate");
const {
  TYPE_CREATE_SCHEMA,
  TYPE_UPDATE_SCHEMA,
} = require("../utils/validationSchemas");
const {
  createType,
  getTypes,
  getTypeById,
  updateType,
  deleteType,
} = require("../controllers/typesController");

const typesRouter = Router();

typesRouter.post("/", validateBody(TYPE_CREATE_SCHEMA), createType);
typesRouter.get("/", getTypes);
typesRouter.get("/:id", validateId, getTypeById);
typesRouter.patch(
  "/:id",
  validateId,
  validateBody(TYPE_UPDATE_SCHEMA),
  updateType,
);
typesRouter.delete("/:id", validateId, deleteType);

module.exports = typesRouter;
