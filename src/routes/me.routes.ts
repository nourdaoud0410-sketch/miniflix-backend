import express from "express";
import { getMe, getMyList, addToMyList, removeFromMyList } from "../controllers/me.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

// Monté sur /api/me dans app.ts
const router = express.Router();

// router.use() applique requireAuth à TOUTES les routes de ce fichier :
// sans jeton valide, l'utilisateur reçoit 401 avant même d'atteindre le controller.
router.use(requireAuth);

// GET /api/me -> 200 IPublicUser | 401
router.get("/", getMe);

// GET /api/me/list -> 200 IMovie[] | 401
router.get("/list", getMyList);

// POST /api/me/list/:movieId -> 201 IMovie[] (liste mise à jour) | 400 | 401 | 404 | 409
router.post("/list/:movieId", addToMyList);

// DELETE /api/me/list/:movieId -> 200 IMovie[] (liste mise à jour) | 400 | 401 | 404
router.delete("/list/:movieId", removeFromMyList);

export default router;
