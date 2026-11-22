// Fourni : la liste personnelle "My List" de chaque utilisateur.
// Une entrée = "l'utilisateur userId a ajouté le film movieId à sa liste".

export interface IListEntry {
  userId: number;
  movieId: number;
}

// Au démarrage, le compte demo (id 2) a déjà 2 films dans sa liste.
export const lists: IListEntry[] = [
  { userId: 2, movieId: 3 },
  { userId: 2, movieId: 5 },
];
