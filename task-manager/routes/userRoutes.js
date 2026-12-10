const express = require("express");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/usercontroller");

const validate = require("../middleware/validateMiddleware");
const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8)
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
});

router.post(
    "/register",
    validate(registerSchema),
    register
);

router.post(
    "/login",
    validate(loginSchema),
    login
);

module.exports = router;