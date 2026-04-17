const errorResponse = require("../../utils/responseHelper");

const errorHandler = (err, req, res, next) => {
  console.error(err);
  return errorResponse(
    res,
    err.message || "Internal Server Error",
    err.status || 500
  );
};

module.exports = errorHandler;
