// Fourni : les sessions de connexion.
// À chaque login réussi, on crée un jeton (token) et on retient à quel utilisateur il appartient.
// Ensuite, le frontend renvoie ce jeton dans l'en-tête "Authorization: Bearer <token>".

export interface ISession {
  token: string;
  userId: number;
}

export const sessions: ISession[] = [];
