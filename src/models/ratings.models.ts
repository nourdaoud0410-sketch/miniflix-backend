// Fourni : les notes (1 à 5 étoiles). Une note = un utilisateur + un film + une valeur.

export interface IRating {
  userId: number;
  movieId: number;
  value: number;
}

// Notes de départ. Les userId 101 à 104 représentent d'autres spectateurs :
// ils n'ont pas de compte, ils servent seulement à remplir les moyennes.
// Le compte demo (id 2) n'a encore rien noté.
export const ratings: IRating[] = [
  { userId: 1, movieId: 1, value: 5 }, { userId: 101, movieId: 1, value: 4 }, { userId: 102, movieId: 1, value: 5 },
  { userId: 1, movieId: 2, value: 4 }, { userId: 101, movieId: 2, value: 5 }, { userId: 103, movieId: 2, value: 4 },
  { userId: 101, movieId: 3, value: 3 }, { userId: 102, movieId: 3, value: 4 },
  { userId: 1, movieId: 4, value: 4 }, { userId: 103, movieId: 4, value: 3 }, { userId: 104, movieId: 4, value: 4 },
  { userId: 101, movieId: 5, value: 5 }, { userId: 104, movieId: 5, value: 5 },
  { userId: 102, movieId: 6, value: 4 },
  { userId: 101, movieId: 7, value: 3 }, { userId: 102, movieId: 7, value: 4 }, { userId: 103, movieId: 7, value: 3 },
  { userId: 103, movieId: 8, value: 2 }, { userId: 104, movieId: 8, value: 4 },
  { userId: 1, movieId: 9, value: 3 }, { userId: 101, movieId: 9, value: 4 },
  { userId: 101, movieId: 11, value: 3 }, { userId: 104, movieId: 11, value: 2 },
  { userId: 1, movieId: 12, value: 5 }, { userId: 102, movieId: 12, value: 4 },
];
