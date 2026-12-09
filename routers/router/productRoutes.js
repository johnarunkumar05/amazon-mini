const express = require("express");

const router = express.Router();
//get prod
router.get("/", (req, res) => {
    res.send("All products");
});
//get prod onlt 1
router.get("/:id", (req, res) => {
    res.send(`Product ID: ${req.params.id}`);
});
//add prod
router.post("/", (req, res) => {
    res.send("Product created");
}); 
//delete prod
router.delete("/:id", (req, res) => {
    res.send(`Product ${req.params.id} deleted`);
});

module.exports = router;    