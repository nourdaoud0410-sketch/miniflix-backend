import { lists } from "../models/lists.models.js";
import { type IMovie } from "../models/movies.models.js";
import { findMovieById } from "./movie.service.js";

// Les FILMS de la liste d'un utilisateur (pas les entrées { userId, movieId } : les films complets).
export function findUserList(userId: number): IMovie[] {
  // À FAIRE (mission 6) :
  // pour chaque entrée de lists dont entry.userId === userId,
  // retrouver le film avec findMovieById(entry.movieId) et l'ajouter au résultat s'il existe.
  const userEntries = lists.filter(entry => entry.userId === userId);
  const result: IMovie[] = [];
  for (const entry of userEntries) {
    const movie = findMovieById(entry.movieId);
    if (movie) {
      result.push(movie);
    }
  }
  return result;
}
export function isInUserList(userId: number, movieId: number): boolean {
  // À FAIRE (mission 6) : lists.some(...)
  for (const entry of lists) {
    if (entry.userId === userId && entry.movieId === movieId) {
      return true;
    }
  }

  return false;
}

// Ajoute le film à la liste et renvoie la liste mise à jour (IMovie[]).
export function addMovieToList(userId: number, movieId: number): IMovie[] {
  // À FAIRE (mission 6) : lists.push(...), puis return findUserList(userId)
  lists.push({ userId, movieId });

  return findUserList(userId);
}

// Retire le film de la liste et renvoie la liste mise à jour (IMovie[]).
export function removeMovieFromList(userId: number, movieId: number): IMovie[] {
  // À FAIRE (mission 6) : findIndex, splice, puis return findUserList(userId)
  const index = lists.findIndex(
    entry => entry.userId === userId && entry.movieId === movieId
  );

  if (index !== -1) {
    lists.splice(index, 1);
  }

  return findUserList(userId);
}
