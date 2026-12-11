const express = require("express");
const router = require("./routes");
const { STATIC_DIR } = require("./constants");
const {
  yupErrorHandler,
  mongooseErrorHandler,
  multerErrorHandler,
  errorHandler,
} = require("./middlewares/errorHandlers");

const app = express();

app.use(express.json());
app.use(express.static(STATIC_DIR)); 
app.use("/api", router);

app.use(
  yupErrorHandler,
  mongooseErrorHandler,
  multerErrorHandler,
  errorHandler,
);

module.exports = app;
