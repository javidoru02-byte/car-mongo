const { Schema, model } = require("mongoose");
const {
  ENGINE_TYPES,
  BODYWORK_TYPES,
  GEAR_TYPES,
  FIRST_CAR_YEAR,
} = require("../constants");

const carSchema = new Schema(
  {
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
      lowercase: true,
      maxLength: [32, "Brand cannot exceed 32 characters"],
    },
    model: {
      type: String,
      required: [true, "Model is required"],
      trim: true,
      maxLength: [64, "Model cannot exceed 64 characters"],
    },
    year: {
      type: Number,
      required: [true, "Year is required"],
      min: [FIRST_CAR_YEAR, `Year must be ${FIRST_CAR_YEAR} or later`],
      validate: {
        validator: (value) =>
          Number.isInteger(value) && value <= new Date().getFullYear(),
        message: "Year must be an integer and not later than the current year",
      },
    },
    color: {
      type: String,
      required: [true, "Color is required"],
      trim: true,
      lowercase: true,
      maxLength: [32, "Color cannot exceed 32 characters"],
    },
    engine_type: {
      type: String,
      required: [true, "Engine type is required"],
      enum: ENGINE_TYPES,
    },
    bodywork_type: {
      type: String,
      required: [true, "Bodywork type is required"],
      enum: BODYWORK_TYPES,
    },
    gear_type: {
      type: String,
      required: [true, "Gear type is required"],
      enum: GEAR_TYPES,
    },
    new: {
      type: Boolean,
      default: false,
    },
    logo: {
      type: String,
      default: null,
    },
    typeId: {
      type: Schema.Types.ObjectId,
      required: [true, "Type ID is required"],
      ref: "Type",
    },
  },
  { timestamps: true, versionKey: false },
);

module.exports = model("Car", carSchema);
