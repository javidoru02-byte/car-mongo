const { Router } = require("express");
const typesRouter = require("./typesRouter");
const carsRouter = require("./carsRouter");

const router = Router();

router.use("/types", typesRouter);
router.use("/cars", carsRouter);

module.exports = router;
