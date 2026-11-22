import { lists } from "../models/lists.models.js";
import { type IMovie } from "../models/movies.models.js";
import { findMovieById } from "./movie.service.js";

// Les FILMS de la liste d'un utilisateur (pas les entrées { userId, movieId } : les films complets).
export function findUserList(userId: number): IMovie[] {
  // À FAIRE (mission 6) :
  // pour chaque entrée de lists dont entry.userId === userId,
  // retrouver le film avec findMovieById(entry.movieId) et l'ajouter au résultat s'il existe.
  throw new Error("Not implemented yet: findUserList");
}

export function isInUserList(userId: number, movieId: number): boolean {
  // À FAIRE (mission 6) : lists.some(...)
  throw new Error("Not implemented yet: isInUserList");
}

// Ajoute le film à la liste et renvoie la liste mise à jour (IMovie[]).
export function addMovieToList(userId: number, movieId: number): IMovie[] {
  // À FAIRE (mission 6) : lists.push(...), puis return findUserList(userId)
  throw new Error("Not implemented yet: addMovieToList");
}

// Retire le film de la liste et renvoie la liste mise à jour (IMovie[]).
export function removeMovieFromList(userId: number, movieId: number): IMovie[] {
  // À FAIRE (mission 6) : findIndex, splice, puis return findUserList(userId)
  throw new Error("Not implemented yet: removeMovieFromList");
}
