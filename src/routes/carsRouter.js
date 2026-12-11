const { Router } = require("express");
const validateId = require("../middlewares/validateId");
const { validateBody } = require("../middlewares/validate");
const {
  CAR_CREATE_SCHEMA,
  CAR_UPDATE_SCHEMA,
} = require("../utils/validationSchemas");
const upload = require("../middlewares/upload");
const {
  createCar,
  getCarById,
  updateCar,
  deleteCar,
  getCars,
  getCarsStatsByType,
  getCarsByTypeName,
  uploadCarLogo,
} = require("../controllers/carsController");
const { paginate } = require("../middlewares/paginate");

const carsRouter = Router();

carsRouter.post("/", validateBody(CAR_CREATE_SCHEMA), createCar);
carsRouter.get("/", paginate, getCars);
carsRouter.get("/stats/types", getCarsStatsByType);
carsRouter.get("/types/:typeName", getCarsByTypeName);
carsRouter.get("/:id", validateId, getCarById);
carsRouter.patch(
  "/:id",
  validateId,
  validateBody(CAR_UPDATE_SCHEMA),
  updateCar,
);
carsRouter.delete("/:id", validateId, deleteCar);

carsRouter.patch("/:id/logo", validateId, upload.single("logo"), uploadCarLogo);

module.exports = carsRouter;
