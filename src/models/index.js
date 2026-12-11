const mongoose = require("mongoose");
const Type = require("./Type");
const Car = require("./Car");

const { MONGO_PORT, MONGO_DB_NAME } = process.env;

const connectDB = async () => {
  await mongoose.connect(`mongodb://127.0.0.1:${MONGO_PORT}/${MONGO_DB_NAME}`); 
  console.log("MongoDB connected");
};

module.exports = { connectDB, Type, Car };