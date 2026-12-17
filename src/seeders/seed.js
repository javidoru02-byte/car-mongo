require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const { connectDB, Type, Car } = require("../models");
const { types, cars } = require("./data");

const seed = async () => {
  try {
    await connectDB();

    await Car.deleteMany({});
    await Type.deleteMany({});

    const createdTypes = await Type.insertMany(types);

    const typeIds = {};
    createdTypes.forEach((type) => {
      typeIds[type.name] = type._id;
    });

    const carsWithTypes = cars.map(({ type, ...car }) => ({
      ...car,
      typeId: typeIds[type],
    }));

    const createdCars = await Car.insertMany(carsWithTypes);

    console.log(`Types: ${createdTypes.length}, cars: ${createdCars.length}`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();
