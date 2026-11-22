import express from "express";
import { getMovies, getMovieById, createMovie, updateMovie, deleteMovie } from "../controllers/movies.controller.js";
import { rateMovie } from "../controllers/ratings.controller.js";
import { requireAuth, requireAdmin } from "../middlewares/auth.middleware.js";

// Monté sur /api/movies dans app.ts
const router = express.Router();

// ---------- Public ----------
// GET /api/movies?q=&genre=&sort=&page=&pageSize= -> 200 IMoviePage
router.get("/", getMovies);

// GET /api/movies/:id -> 200 IMovie | 400 | 404
router.get("/:id", getMovieById);

// ---------- Connecté ----------
// Les middlewares s'exécutent dans l'ordre, de gauche à droite :
// requireAuth vérifie le jeton (401), PUIS le controller s'exécute.
// POST /api/movies/:id/ratings  body { value: 1..5 } -> 201 IMovie | 400 | 401 | 404 | 409
router.post("/:id/ratings", requireAuth, rateMovie);

// ---------- Admin ----------
// requireAuth (401) -> requireAdmin (403) -> controller
// POST /api/movies -> 201 IMovie | 400 | 401 | 403
router.post("/", requireAuth, requireAdmin, createMovie);

// PUT /api/movies/:id -> 200 IMovie | 400 | 401 | 403 | 404
router.put("/:id", requireAuth, requireAdmin, updateMovie);

// DELETE /api/movies/:id -> 200 IMovie (le film supprimé) | 400 | 401 | 403 | 404
router.delete("/:id", requireAuth, requireAdmin, deleteMovie);

export default router;
