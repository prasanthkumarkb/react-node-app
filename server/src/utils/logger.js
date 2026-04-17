const winston = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");
const fs = require("fs");
const path = require("path");

// Define the path for the logs folder relative to the project root
const logsDir = path.join(__dirname, "../logs"); // Navigates to the logs folder from the utility folder

// Create the logs folder if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true }); // Ensures the folder is created
}

// Create a logger instance
const logger = winston.createLogger({
  level: "info", // Default log level
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    })
  ),
  transports: [
    new DailyRotateFile({
      dirname: logsDir, // Directory to save logs
      filename: "%DATE%-app.log", // File name pattern
      datePattern: "YYYY-MM-DD", // Rotate daily
      maxSize: "20m", // Maximum file size before creating a new file
      maxFiles: "14d", // Keep logs for 14 days
      zippedArchive: false, // Compress old log files
    }),
    new winston.transports.Console(), // Log to console
  ],
});

module.exports = logger;
