const yup = require("yup");
const { isValidObjectId } = require("mongoose");
const {
  ENGINE_TYPES,
  BODYWORK_TYPES,
  GEAR_TYPES,
  FIRST_CAR_YEAR,
} = require("../constants");

const TYPE_CREATE_SCHEMA = yup.object({
  name: yup
    .string()
    .trim()
    .lowercase()
    .max(32)
    .required("Type name is required"),
  description: yup.string().trim().max(255),
});

const CAR_CREATE_SCHEMA = yup.object({
  brand: yup.string().trim().lowercase().max(32).required("Brand is required"),

  model: yup.string().trim().max(64).required("Model is required"),

  year: yup
    .number()
    .integer()
    .min(FIRST_CAR_YEAR)
    .max(new Date().getFullYear())
    .required("Year is required"),

  color: yup.string().trim().max(32).lowercase().required("Color is required"),

  engine_type: yup
    .string()
    .oneOf(ENGINE_TYPES)
    .required("Engine type is required"),

  bodywork_type: yup
    .string()
    .oneOf(BODYWORK_TYPES)
    .required("Bodywork type is required"),

  gear_type: yup.string().oneOf(GEAR_TYPES).required("Gear type is required"),

  new: yup.boolean(),

  typeId: yup
    .string()
    .test(
      "is-valid-object-id",
      "Invalid typeId",
      (value) => value === undefined || isValidObjectId(value),
    )
    .required("Type ID is required"),
});

const CAR_UPDATE_SCHEMA = CAR_CREATE_SCHEMA.partial();
const TYPE_UPDATE_SCHEMA = TYPE_CREATE_SCHEMA.partial();

module.exports = {
  TYPE_CREATE_SCHEMA,
  TYPE_UPDATE_SCHEMA,
  CAR_CREATE_SCHEMA,
  CAR_UPDATE_SCHEMA,
};
