import { type Request, type Response } from "express";
import { getCurrentUser } from "../middlewares/auth.middleware.js";
import { findMovieById } from "../services/movie.service.js";
import { hasUserRated, addRating } from "../services/rating.service.js";
import { parseId } from "../utils/validation.js";

// POST /api/movies/:id/ratings   body { "value": 4 }   (connecté)
export const rateMovie = (req: Request, res: Response) => {
  // À FAIRE (mission 7) : vérifier dans CET ORDRE (la Checklist en dépend) :
  // 1. id invalide                                         -> 400 "Invalid movie id."
  // 2. film introuvable                                    -> 404 "Movie not found."
  // 3. req.body?.value n'est pas un entier entre 1 et 5   -> 400 "Rating value must be an integer between 1 and 5."
  // 4. l'utilisateur a déjà noté ce film                   -> 409 "You already rated this movie."
  // 5. sinon -> 201 { message: "Rating saved.", data: addRating(movie, user.id, value) }
  // L'utilisateur connecté : const user = getCurrentUser(res);
  res.status(501).json({ message: "Not implemented yet: POST /api/movies/:id/ratings" });
};
