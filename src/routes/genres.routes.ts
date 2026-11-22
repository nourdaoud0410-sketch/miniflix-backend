import express from "express";
import { getGenres } from "../controllers/movies.controller.js";

// Monté sur /api/genres dans app.ts
const router = express.Router();

// GET /api/genres -> 200 string[]
router.get("/", getGenres);

export default router;
