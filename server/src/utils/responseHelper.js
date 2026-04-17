const successResponse = (res, message, data = {}, status = 200) => {
  return res.status(status).json({ status: 200, success: true, message, data });
};

const errorResponse = (res, message, status = 400) => {
  return res.status(status).json({ status: 400, success: false, message });
};

module.exports = { successResponse, errorResponse };
