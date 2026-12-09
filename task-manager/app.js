const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

const notFound = require("./middleware/notFoundMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173"
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, //15 minutes 60 seconds per min and 1000 ms poer sec
    limit: 100
});

app.use(limiter);

// Parse JSON request bodies
app.use(express.json({ limit: "100kb" }));

// URL-encoded form bodies
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Manager API is running"
    });
});

// Mount routers
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// 404 handler
app.use(notFound);

// Central error handler — keep this last
app.use(errorHandler);

module.exports = app;

/*
Express processes middleware in registration order.

If a request matches a route and that route sends a response, Express doesn't continue to the later middleware.

If no route handles the request, the 404 middleware runs.

If an error is passed to next(error), Express skips ordinary middleware and looks for error-handling middleware.

The error handler then generates the response.
*/