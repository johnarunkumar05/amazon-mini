const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authMiddleware");
const validate = require("../middleware/validateMiddleware");

const {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const { z } = require("zod");

// All routes below this middleware require authentication
router.use(authenticate);

const createTaskSchema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500).optional().default("")
});

const updateTaskSchema = z.object({
    title: z.string().min(1).max(100).optional(),
    description: z.string().max(500).optional(),
    completed: z.boolean().optional()
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field is required"
});

// CREATE
router.post(
    "/",
    validate(createTaskSchema),
    createTask
);

// READ ALL
router.get("/", getTasks);

// READ ONE
router.get("/:id", getTask);

// UPDATE
router.patch(
    "/:id",
    validate(updateTaskSchema),
    updateTask
);

// DELETE
router.delete("/:id", deleteTask);

module.exports = router;