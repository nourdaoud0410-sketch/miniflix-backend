import { type Request, type Response } from "express";
import { getCurrentUser } from "../middlewares/auth.middleware.js";
import { toPublicUser } from "../services/auth.service.js";
import { findMovieById } from "../services/movie.service.js";
import { findUserList, isInUserList, addMovieToList, removeMovieFromList } from "../services/myList.service.js";
import { parseId } from "../utils/validation.js";

// Toutes ces routes passent d'abord par requireAuth (voir me.routes.ts) :
// ici, getCurrentUser(res) renvoie donc toujours l'utilisateur connecté.

// GET /api/me
export const getMe = (req: Request, res: Response) => {
  // À FAIRE (mission 5) : 200 { message: "Current user.", data: toPublicUser(getCurrentUser(res)) }
  res.status(501).json({ message: "Not implemented yet: GET /api/me" });
};

// GET /api/me/list
export const getMyList = (req: Request, res: Response) => {
  // À FAIRE (mission 6) : 200 { message: "List fetched.", data: findUserList(user.id) }
  res.status(501).json({ message: "Not implemented yet: GET /api/me/list" });
};

// POST /api/me/list/:movieId
export const addToMyList = (req: Request, res: Response) => {
  // À FAIRE (mission 6) :
  // - parseId(req.params.movieId) null  -> 400 "Invalid movie id."
  // - film introuvable                  -> 404 "Movie not found."
  // - déjà dans la liste                -> 409 "Movie is already in your list."
  // - sinon -> 201 { message: "Movie added to your list.", data: addMovieToList(user.id, movieId) }
  res.status(501).json({ message: "Not implemented yet: POST /api/me/list/:movieId" });
};

// DELETE /api/me/list/:movieId
export const removeFromMyList = (req: Request, res: Response) => {
  // À FAIRE (mission 6) :
  // - id invalide -> 400 | film introuvable -> 404 "Movie not found."
  // - pas dans la liste -> 404 "Movie is not in your list."
  // - sinon -> 200 { message: "Movie removed from your list.", data: removeMovieFromList(user.id, movieId) }
  res.status(501).json({ message: "Not implemented yet: DELETE /api/me/list/:movieId" });
};
