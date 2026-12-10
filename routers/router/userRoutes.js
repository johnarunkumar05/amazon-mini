const express = require("express");

const router = express.Router();

// GET users
router.get("/", (req, res) => {
    res.send("All users");
});

// GET user
router.get("/:id", (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});

// POST user
router.post("/", (req, res) => {
    res.send("User created");
});

// DELETEuser
router.delete("/:id", (req, res) => {
    res.send(`User ${req.params.id} deleted`);
});

module.exports = router;