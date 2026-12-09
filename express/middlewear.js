const express = require("express");
const app = express();

// Middleware
function logger(req, res, next) {
    console.log(`${req.method} ${req.url}`);
    next();
}
function authenticate(req, res, next) {
    // Authentication logic here
    if (req.headers.authorization !== "Bearer mysecrettoken") {
        return res.status(401).json({ message: "Unauthorized" });
    }
    else{
        next();
    }
}
// Register middleware
app.use(logger);
app.use(authenticate);

// Routes
app.get("/", (req, res) => {
    res.send("Home Page");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
