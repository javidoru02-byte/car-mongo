const createError = require("http-errors");
const { Car, Type } = require("../models");

const getCars = async (req, res, next) => {
  try {
    const { page, limit, skip } = req.pagination;
    const { brand, color } = req.query;

    const filter = {};
    if (brand) filter.brand = brand.trim().toLowerCase();
    if (color) filter.color = color.trim().toLowerCase();

    const [cars, total] = await Promise.all([
      Car.find(filter)
        .sort({ createdAt: -1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .populate("typeId", "name"),
      Car.countDocuments(filter),
    ]);

    res.json({
      data: cars,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const createCar = async (req, res, next) => {
  try {
    const typeExists = await Type.exists({ _id: req.body.typeId });

    if (!typeExists) {
      return next(createError(404, "Type not found"));
    }

    const car = await Car.create(req.body);
    res.status(201).json({ data: car });
  } catch (error) {
    next(error);
  }
};

const getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id).populate(
      "typeId",
      "name description",
    );
    if (!car) {
      return next(createError(404, "Car not found"));
    }

    res.json({ data: car });
  } catch (error) {
    next(error);
  }
};

const updateCar = async (req, res, next) => {
  try {
    if (req.body.typeId) {
      const typeExists = await Type.exists({ _id: req.body.typeId });
      if (!typeExists) {
        return next(createError(404, "Type not found"));
      }
    }

    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    }).populate("typeId", "name description");

    if (!updatedCar) {
      return next(createError(404, "Car not found"));
    }

    res.json({ data: updatedCar });
  } catch (error) {
    next(error);
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const deletedCar = await Car.findByIdAndDelete(req.params.id);
    if (!deletedCar) {
      return next(createError(404, "Car not found"));
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const getCarsStatsByType = async (req, res, next) => {
  try {
    const stats = await Car.aggregate([
      {
        $lookup: {
          from: "types",
          localField: "typeId",
          foreignField: "_id",
          as: "type",
        },
      },
      { $unwind: "$type" },
      { $group: { _id: "$type.name", count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $project: { _id: 0, type: "$_id", count: 1 } },
    ]);

    res.json({ data: stats });
  } catch (error) {
    next(error);
  }
};

const getCarsByTypeName = async (req, res, next) => {
  try {
    const typeName = req.params.typeName.trim().toLowerCase();

    const cars = await Car.aggregate([
      {
        $lookup: {
          from: "types",
          localField: "typeId",
          foreignField: "_id",
          as: "type",
        },
      },
      { $unwind: "$type" },
      { $match: { "type.name": typeName } },
      { $sort: { createdAt: -1, _id: 1 } },
      { $addFields: { typeName: "$type.name" } },
      { $project: { type: 0 } },
    ]);

    res.json({ data: cars });
  } catch (error) {
    next(error);
  }
};

const uploadCarLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(createError(400, "Logo file is required"));
    }

    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      { logo: req.file.filename },
      { returnDocument: "after" },
    ).populate("typeId", "name description");

    if (!updatedCar) {
      return next(createError(404, "Car not found"));
    }

    res.json({ data: updatedCar });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCar,
  getCarById,
  updateCar,
  uploadCarLogo,
  deleteCar,
  getCars,
  getCarsStatsByType,
  getCarsByTypeName,
};
