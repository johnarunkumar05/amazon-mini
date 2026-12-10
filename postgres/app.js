const express = require("express");
const userRoutes = require("./routes/userRoutes");
const taskRouts = require("./routes/taskRouts")
console.log("User routes:", typeof userRoutes);
console.log("Task routes:", typeof taskRoutes);
const app = express();

app.use(express.json());

app.use("/users", userRoutes)
app.use("/tasks", taskRouts)
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal server error"
    });
});

module.exports = app;