const User = require("../models/userModel");

async function getUsers(req, res, next) {
    try {
        const users = await User.getAllUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
}

async function getUser(req, res, next) {
    try {
        const user = await User.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
}

async function addUser(req, res, next) {
    try {
        const { name, email } = req.body;

        const user = await User.createUser(name, email);

        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
}
async function deleteUserdetail(req, res, next) {
    try {
        const id = req.params.id;

        const result = await User.deleteUser(id);

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getUsers,
    getUser,
    addUser,
    deleteUserdetail
};      
