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
  const movieId = parseId(req.params.id);

  // 1. Vérifier l'id
  if (movieId === null) {
    return res.status(400).json({
      message: "Invalid movie id."
    });
  }

  // 2. Vérifier si le film existe
  const movie = findMovieById(movieId);

  if (!movie) {
    return res.status(404).json({
      message: "Movie not found."
    });
  }

  // 3. Vérifier la valeur de la note
  const value = req.body?.value;

  if (!Number.isInteger(value) || value < 1 || value > 5) {
    return res.status(400).json({
      message: "Rating value must be an integer between 1 and 5."
    });
  }

  // Récupérer l'utilisateur connecté
  const user = getCurrentUser(res);

  // 4. Vérifier si l'utilisateur a déjà noté
  if (hasUserRated(user.id, movieId)) {
    return res.status(409).json({
      message: "You already rated this movie."
    });
  }

  // 5. Enregistrer la note
  return res.status(201).json({
    message: "Rating saved.",
    data: addRating(movie, user.id, value)
  });
};
