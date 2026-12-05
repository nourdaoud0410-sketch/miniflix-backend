import { ratings } from "../models/ratings.models.js";
import { type IMovie } from "../models/movies.models.js";

// true si cet utilisateur a déjà noté ce film (une seule note par utilisateur et par film).
export function hasUserRated(userId: number, movieId: number): boolean {
  // À FAIRE (mission 7) : ratings.some(...)
  for (const rating of ratings) {
    if (rating.userId === userId && rating.movieId === movieId) {
      return true;
    }
  }

  return false;
}

// Enregistre une note, recalcule la moyenne du film et renvoie le film mis à jour.
export function addRating(movie: IMovie, userId: number, value: number): IMovie {
  // À FAIRE (mission 7) :
  // 1. ratings.push({ userId, movieId: movie.id, value })
  // 2. Récupérer toutes les notes de ce film (filter)
  // 3. movie.ratingCount = nombre de notes
  // 4. movie.ratingAverage = moyenne arrondie à 1 décimale : Math.round(moyenne * 10) / 10
  //    (ex. 4.666 -> 4.7). Comme "movie" vient du tableau movies, le modifier suffit.
  // 5. Renvoyer movie
  
   ratings.push({
    userId: userId,
    movieId: movie.id,
    value: value
  });
  const movieRatings = ratings.filter(rating => rating.movieId === movie.id);
  movie.ratingCount = movieRatings.length;
  let total = 0;
  for (const rating of movieRatings) {
    total = total + rating.value;
  }
  const average = total / movie.ratingCount;
  movie.ratingAverage = Math.round(average * 10) / 10;
  return movie;
}
