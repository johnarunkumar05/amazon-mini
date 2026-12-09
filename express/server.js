
const express = require("express");

const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "John", age: 21 },
    { id: 2, name: "Alex", age: 22 }
];

// READ ALL
app.get("/users", (req, res) => {
    res.json(users);
});

// READ ONE
app.get("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

// CREATE
app.post("/users", (req, res) => {

    const newUser = {
        id: Date.now(),
        name: req.body.name,
        age: req.body.age
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// UPDATE
app.patch("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (req.body.name !== undefined) {
        user.name = req.body.name;
    }

    if (req.body.age !== undefined) {
        user.age = req.body.age;
    }

    res.json(user);
});

// DELETE
app.delete("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
