// Fourni : les films, stockés en mémoire dans un tableau TypeScript.
// Les données sont remises à zéro à chaque redémarrage du serveur.

export interface IMovie {
  id: number;
  title: string;
  year: number;
  genres: string[];
  durationMinutes: number;
  synopsis: string;
  posterUrl: string;
  ratingAverage: number; // 0 si aucune note, sinon moyenne arrondie à 1 décimale
  ratingCount: number;
}

// Les champs envoyés par l'admin pour créer ou modifier un film (sans id ni notes).
export interface IMovieInput {
  title: string;
  year: number;
  genres: string[];
  durationMinutes: number;
  synopsis: string;
  posterUrl: string;
}

// Réponse paginée de GET /api/movies
export interface IMoviePage {
  items: IMovie[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

function poster(id: number): string {
  return `https://picsum.photos/seed/miniflix-${id}/400/600`;
}

// Attention : "movies" est une constante exportée. Vous ne pouvez pas faire "movies = ..."
// depuis un autre fichier. Pour modifier le tableau, utilisez push(), splice() ou movies[index] = ...
// Les moyennes ci-dessous correspondent aux notes de départ de ratings.models.ts.
export const movies: IMovie[] = [
  { id: 1, title: "The Quiet Harbor", year: 2019, genres: ["Drama"], durationMinutes: 112, synopsis: "A retired lighthouse keeper takes in a runaway teenager. Over one winter, both learn to speak again.", posterUrl: poster(1), ratingAverage: 4.7, ratingCount: 3 },
  { id: 2, title: "Orbit of Ashes", year: 2023, genres: ["Sci-Fi", "Thriller"], durationMinutes: 128, synopsis: "The last crew of a failing space station discovers that their rescue ship was never sent.", posterUrl: poster(2), ratingAverage: 4.3, ratingCount: 3 },
  { id: 3, title: "Paper Lanterns", year: 2008, genres: ["Romance", "Drama"], durationMinutes: 104, synopsis: "Two strangers meet every year at the same riverside festival, never asking each other's names.", posterUrl: poster(3), ratingAverage: 3.5, ratingCount: 2 },
  { id: 4, title: "Lowland Heist", year: 2015, genres: ["Action", "Thriller"], durationMinutes: 117, synopsis: "A crew of engineers plans to rob a flood-control vault during the storm of the century.", posterUrl: poster(4), ratingAverage: 3.7, ratingCount: 3 },
  { id: 5, title: "The Clockmaker's Garden", year: 2021, genres: ["Animation", "Adventure"], durationMinutes: 96, synopsis: "A curious girl finds a garden where every flower ticks, and time itself is starting to wilt.", posterUrl: poster(5), ratingAverage: 5, ratingCount: 2 },
  { id: 6, title: "Salt and Static", year: 2012, genres: ["Documentary"], durationMinutes: 88, synopsis: "A portrait of the radio operators who still keep watch over a remote northern coastline.", posterUrl: poster(6), ratingAverage: 4, ratingCount: 1 },
  { id: 7, title: "Midnight at the Laundromat", year: 2017, genres: ["Comedy", "Romance"], durationMinutes: 99, synopsis: "Two insomniacs keep meeting at the same 24-hour laundromat. Their socks keep getting mixed up.", posterUrl: poster(7), ratingAverage: 3.3, ratingCount: 3 },
  { id: 8, title: "Hollow Pines", year: 2020, genres: ["Horror", "Thriller"], durationMinutes: 101, synopsis: "A family moves into a forest cabin where the trees seem to lean a little closer every night.", posterUrl: poster(8), ratingAverage: 3, ratingCount: 2 },
  { id: 9, title: "Northbound Express", year: 1998, genres: ["Adventure", "Action"], durationMinutes: 121, synopsis: "A train conductor must protect a stolen map across three countries and one very long winter.", posterUrl: poster(9), ratingAverage: 3.5, ratingCount: 2 },
  { id: 10, title: "A Year Without Rain", year: 2025, genres: ["Drama"], durationMinutes: 109, synopsis: "In a drought-stricken village, a young teacher organizes the town's most unlikely choir.", posterUrl: poster(10), ratingAverage: 0, ratingCount: 0 },
  { id: 11, title: "Kitchen Wars", year: 2003, genres: ["Comedy"], durationMinutes: 92, synopsis: "Rival chefs are forced to share one tiny restaurant kitchen for a single chaotic summer.", posterUrl: poster(11), ratingAverage: 2.5, ratingCount: 2 },
  { id: 12, title: "Signal From Kepler Station", year: 1995, genres: ["Sci-Fi", "Adventure"], durationMinutes: 135, synopsis: "An astronomer decodes a message that seems to come from her own observatory, forty years in the future.", posterUrl: poster(12), ratingAverage: 4.5, ratingCount: 2 },
];

// Donne le prochain id libre (13, puis 14...). À utiliser lors de la création d'un film.
let nextMovieId = 13;
export function getNextMovieId(): number {
  const id = nextMovieId;
  nextMovieId++;
  return id;
}
