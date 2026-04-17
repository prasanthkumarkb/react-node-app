const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const authRouter = require("./interfaces/routes/authRoutes");
const blogRouter = require("./interfaces/routes/blogRoutes");
const errorHandler = require("./interfaces/middlewares/errorHandler");
const dotenv = require("dotenv");
const logger = require("./utils/logger");

dotenv.config();

class App {
  app;

  constructor() {
    this.app = express();
    this.config();
    this.registerRoutes();
    this.app.use(errorHandler); // Global error handler
  }

  config() {
    // Enable CORS for all routes (you can specify origins if needed)
    this.app.use(
      cors({
        origin: "*", // You can specify specific origins instead of '*' for more security, e.g., 'http://localhost:3000'
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
      })
    );
    this.app.use(bodyParser.urlencoded({ extended: false }));
    this.app.use(bodyParser.json());
    // Serve uploaded files statically from the /uploads path (server/uploads)
    this.app.use(
      "/uploads",
      express.static(path.join(__dirname, "..", "uploads"))
    );
  }

  registerRoutes() {
    this.app.use("/api/auth", authRouter);
    this.app.use("/api/blogs", blogRouter);
  }

  startServer() {
    const PORT = process.env.PORT || 8080;
    try {
      this.app.listen(PORT, () => {
        console.log(`App listening on port ===> http://localhost:${PORT}/`);
      });
    } catch (error) {
      console.error("Server could not be started", error);
      process.exit(1);
    }
    // this.app.listen(PORT, () => {
    //   logger.info(`App listening on http://localhost:${PORT}/`);
    // });
  }
}

const app = new App();
app.startServer();
