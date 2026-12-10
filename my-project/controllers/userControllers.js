// what shud happen
const User = require("../models/userModel");

function getUsers(req, res) {
    const users = User.getAllUsers();

    res.json(users);
}

function getUser(req, res) {
    const user = User.getUserById(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
}

function addUser(req, res) {
    const user = User.createUser(req.body.name);

    res.status(201).json(user);
}

module.exports = {
    getUsers,
    getUser,
    addUser
};