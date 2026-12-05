import { movies, getNextMovieId, type IMovie, type IMovieInput, type IMoviePage } from "../models/movies.models.js";
import { ratings } from "../models/ratings.models.js";
import { lists } from "../models/lists.models.js";
import { parseId } from "../utils/validation.js";
// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string; // texte recherché dans le titre ("" = pas de recherche)
  genre: string; // genre exact ("" = tous les genres)
  sort: string; // "rating" | "year" | "title" | "" (pas de tri)
  page: number; // >= 1
  pageSize: number; // entre 1 et 50
}

// Liste des genres, sans doublons, triée par ordre alphabétique.
// Exemple : ["Action", "Adventure", "Animation", "Comedy", ...]
export function findAllGenres(): string[] {
  // À FAIRE (mission 2) : parcourir movies, puis movie.genres, et ajouter chaque genre
  // pas encore présent dans le résultat (includes). Terminer par .sort().
  let genres:string[]=[]
  for (const movie of movies){
    
    for (const genre of movie.genres){
      if (!genres.includes(genre)) 
        {genres.push(genre)}
    }
  }
  return genres.sort();
}

export function findMovieById(id: number): IMovie | undefined {
  // À FAIRE (mission 2) : utiliser movies.find(...)
  
  return movies.find(movie => movie.id === id);
}
  

// Recherche + filtre + tri + pagination.
export function searchMovies(filters: IMovieFilters): IMoviePage {
  // À FAIRE (mission 3) :
  // 1. Recherche : garder les films dont le titre contient q, SANS tenir compte des majuscules
  //    (toLowerCase() des deux côtés). filter() renvoie un NOUVEAU tableau : parfait pour la suite.
  
  let films=movies.filter(movie =>
    movie.title.toLowerCase().includes(filters.q.toLowerCase())
  );
  // 2. Genre : si genre n'est pas "", garder les films dont movie.genres contient ce genre.
  if (filters.genre !== "") {
    films=films.filter(movie => movie.genres.includes(filters.genre));
  }
  // 3. Tri :  "rating" -> ratingAverage décroissant | "year" -> année décroissante (plus récent d'abord)
  //           "title"  -> ordre alphabétique (a.title.localeCompare(b.title))
  if (filters.sort === "rating") {
    films.sort((a, b) => b.ratingAverage - a.ratingAverage);
  } else if (filters.sort === "year") {
    films.sort((a, b) => b.year - a.year);
  } else if (filters.sort === "title") {
    
    films.sort((a, b) => a.title.localeCompare(b.title));
  }
  // 4. Pagination : total = nombre de résultats ; items = slice((page - 1) * pageSize, page * pageSize)
  //    totalPages = Math.ceil(total / pageSize)
  const total = films.length;
  const totalPages = Math.ceil(total/filters.pageSize);
  const debut = (filters.page-1)*filters.pageSize;
  const items = films.slice(debut,debut+filters.pageSize);

  // 5. Renvoyer { items, page, pageSize, total, totalPages }
  return {items,page:filters.page,pageSize:filters.pageSize,total,totalPages};
}

// Crée un film : nouvel id (getNextMovieId), ratingAverage = 0, ratingCount = 0.
export function insertMovie(input: IMovieInput): IMovie {
  // À FAIRE (mission 8) : construire le film, l'ajouter avec movies.push(...), le renvoyer.
  const movie: IMovie = {
    id: getNextMovieId(),
    title: input.title,
    year: input.year,
    genres: input.genres,
    durationMinutes: input.durationMinutes,
    synopsis: input.synopsis,
    posterUrl: input.posterUrl,
    ratingAverage: 0,
    ratingCount: 0
  };
  movies.push(movie);
  return movie;
}

// Remplace les champs modifiables d'un film existant. Renvoie le film mis à jour (ou undefined).
export function replaceMovie(id: number, input: IMovieInput): IMovie | undefined {
  // À FAIRE (mission 8) : findIndex, puis movies[index] = { ...movies[index], ...input }
  // L'id, ratingAverage et ratingCount ne doivent PAS changer.
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) {
    return undefined;
  }
  movies[index] = {
    ...movies[index],
    title: input.title,
    year: input.year,
    genres: input.genres,
    durationMinutes: input.durationMinutes,
    synopsis: input.synopsis,
    posterUrl: input.posterUrl
  };
  return movies[index];
}

// Supprime un film et renvoie le film supprimé (ou undefined s'il n'existe pas).
export function removeMovie(id: number): IMovie | undefined {
  // À FAIRE (mission 8) :
  // 1. findIndex, puis movies.splice(index, 1)   (rappel : impossible d'écrire "movies = movies.filter(...)")
  // 2. Bonus propreté : retirer aussi ses notes (ratings) et ses entrées dans les listes (lists).
  //    Astuce : parcourir le tableau à l'envers avec splice, pour ne pas sauter d'élément.
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) {
    return undefined;
  }
  const deletedMovie = movies[index];
  movies.splice(index, 1);
  for (let i = ratings.length - 1; i >= 0; i--) {
    if (ratings[i].movieId === id) {
      ratings.splice(i, 1);
    }
  }
  for (let i = lists.length - 1; i >= 0; i--) {
    if (lists[i].movieId === id) {
      lists.splice(i, 1);
    }
  }
  return deletedMovie;
}
