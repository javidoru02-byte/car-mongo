const createError = require("http-errors");
const { Type, Car } = require("../models");

const createType = async (req, res, next) => {
  try {
    const newType = await Type.create(req.body);
    res.status(201).json({ data: newType });
  } catch (error) {
    next(error);
  }
};

const getTypes = async (req, res, next) => {
  try {
    const types = await Type.find().sort({ name: 1 });
    res.json({ data: types });
  } catch (error) {
    next(error);
  }
};

const getTypeById = async (req, res, next) => {
  try {
    const type = await Type.findById(req.params.id);
    if (!type) {
      return next(createError(404, "Type not found"));
    }

    return res.json({ data: type });
  } catch (error) {
    next(error);
  }
};

const updateType = async (req, res, next) => {
  try {
    const updatedType = await Type.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updatedType) {
      return next(createError(404, "Type not found"));
    }

    return res.json({ data: updatedType });
  } catch (error) {
    next(error);
  }
};

const deleteType = async (req, res, next) => {
  try {
    const hasCars = await Car.exists({ typeId: req.params.id });
    if (hasCars) {
      return next(createError(409, "Type has cars"));
    }

    const deletedType = await Type.findByIdAndDelete(req.params.id);
    if (!deletedType) {
      return next(createError(404, "Type not found"));
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { createType, getTypes, getTypeById, updateType, deleteType };
