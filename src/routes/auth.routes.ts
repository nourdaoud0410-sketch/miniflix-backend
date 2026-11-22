import express from "express";
import { register, login } from "../controllers/auth.controller.js";

// Monté sur /api/auth dans app.ts
const router = express.Router();

// POST /api/auth/register  body { username, email, password } -> 201 IPublicUser | 400 | 409
router.post("/register", register);

// POST /api/auth/login  body { email, password } -> 200 { token, user } | 400 | 401
router.post("/login", login);

export default router;
