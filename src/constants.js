const path = require("path");

const ENGINE_TYPES = ["petrol", "diesel", "electric", "hybrid", "gas"];
const BODYWORK_TYPES = [
  "sedan",
  "hatchback",
  "wagon",
  "suv",
  "coupe",
  "convertible",
  "pickup",
  "van",
  "other",
];
const GEAR_TYPES = ["manual", "automatic", "robot", "cvt"];

const FIRST_CAR_YEAR = 1886;
const STATIC_DIR = path.resolve(__dirname, "..", process.env.STATIC_PATH);
const IMAGES_DIR = path.join(STATIC_DIR, "images");

module.exports = {
  ENGINE_TYPES,
  BODYWORK_TYPES,
  GEAR_TYPES,
  FIRST_CAR_YEAR,
  STATIC_DIR,
  IMAGES_DIR,
};