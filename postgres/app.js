const express = require("express");
const userRoutes = require("./routes/userRoutes"); //cannot export with {} as it returns obj not func
const taskRouts = require("./routes/taskRouts")
console.log("User routes:", typeof userRoutes);
console.log("Task routes:", typeof taskRoutes);
const app = express();

app.use(express.json());

app.use("/users", userRoutes) //cant use obj only func,  in other files we use model.login() we arae passing middle ware func 
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal server error"
    });
});

module.exports = app;