const { Schema, model } = require("mongoose");

const typeSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      unique: true,
      trim: true,
      lowercase: true,
      maxLength: [32, "Name cannot exceed 32 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxLength: [255, "Description cannot exceed 255 characters"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports = model("Type", typeSchema);
