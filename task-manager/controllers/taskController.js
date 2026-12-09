const Task = require("../models/taskModel");

// CREATE
const createTask = (req, res, next) => {
    try {
        const { title, description } = req.body;

        const task = Task.create(
            title,
            description,
            req.user.id
        );

        res.status(201).json({
            message: "Task created",
            task
        });

    } catch (error) {
        next(error);
    }
};

// READ ALL
const getTasks = (req, res, next) => {
    try {
        const { completed, page = 1, limit = 10 } = req.query;

        let tasks = Task.findAll().filter(
            task => task.userId === req.user.id
        );

        // Filtering
        if (completed !== undefined) {
            if (!["true", "false"].includes(completed)) {
                return res.status(400).json({
                    message: "completed must be true or false"
                });
            }

            tasks = tasks.filter(
                task => task.completed === (completed === "true")
            );
        }

        // Pagination
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (
            !Number.isInteger(pageNumber) ||
            !Number.isInteger(limitNumber) ||
            pageNumber < 1 ||
            limitNumber < 1 ||
            limitNumber > 100
        ) {
            return res.status(400).json({
                message: "Invalid pagination parameters"
            });
        }

        const start = (pageNumber - 1) * limitNumber;

        const paginatedTasks = tasks.slice(
            start,
            start + limitNumber
        );

        res.status(200).json({
            total: tasks.length,
            page: pageNumber,
            limit: limitNumber,
            tasks: paginatedTasks
        });

    } catch (error) {
        next(error);
    }
};

// READ ONE
const getTask = (req, res, next) => {
    try {
        const task = Task.findById(req.params.id);

        if (!task || task.userId !== req.user.id) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};

// UPDATE
const updateTask = (req, res, next) => {
    try {
        const task = Task.findById(req.params.id);

        if (!task || task.userId !== req.user.id) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const updatedTask = Task.update(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Task updated",
            task: updatedTask
        });

    } catch (error) {
        next(error);
    }
};

// DELETE
const deleteTask = (req, res, next) => {
    try {
        const task = Task.findById(req.params.id);

        if (!task || task.userId !== req.user.id) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        Task.delete(req.params.id);

        res.status(200).json({
            message: "Task deleted"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
};