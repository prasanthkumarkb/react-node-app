// const mysql = require("mysql2/promise");
// const dotenv = require("dotenv");

// dotenv.config();

// const db = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// (async () => {
//   try {
//     // Test the connection
//     await db.getConnection();
//     console.log("Database connected successfully.");
//   } catch (error) {
//     console.error("Database connection failed:", error.message);
//   }
// })();

// module.exports = db;
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();
// console.log("DB Config:", {
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   database: process.env.DB_NAME,
//   DB_PASSWORD: process.env.DB_PASSWORD,
// });
// Create connection pool w ith additional configuration options
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true, // Wait for connections if all are in use
  connectionLimit: 10, // Maximum number of connections in pool
  queueLimit: 0, // Unlimited queueing of connection requests
  connectTimeout: 10000, // 10 seconds timeout for establishing connections
});

// Test connection immediately and handle process exit on failure
(async () => {
  let connection;
  try {
    connection = await db.getConnection();
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Database connection failed:", error.message);

    // Exit process with failure code if connection fails
    process.exit(1);
  } finally {
    if (connection) {
      connection.release();
    }
  }
})();

// Add error handling for the pool
db.on("error", (err) => {
  console.error("Database pool error:", err.message);
  if (err.code === "PROTOCOL_CONNECTION_LOST") {
    console.error("Database connection was closed.");
  }
  if (err.code === "ER_CON_COUNT_ERROR") {
    console.error("Database has too many connections.");
  }
  if (err.code === "ECONNREFUSED") {
    console.error("Database connection was refused.");
  }
});

// Graceful shutdown handling
process.on("SIGTERM", async () => {
  console.log("SIGTERM signal received: closing database pool");
  await db.end();
  console.log("Database pool closed");
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT signal received: closing database pool");
  await db.end();
  console.log("Database pool closed");
  process.exit(0);
});

module.exports = db;
