import { ADMIN_EMAIL, ADMIN_PASSWORD } from "../config.js";
import { hashPassword } from "../utils/password.js";

// Fourni : les utilisateurs, stockés en mémoire.

export type Role = "user" | "admin";

// L'utilisateur tel qu'il est STOCKÉ (avec le hash du mot de passe).
export interface IUser {
  id: number;
  username: string;
  email: string; // toujours enregistré en minuscules
  passwordHash: string;
  role: Role;
}

// L'utilisateur tel qu'il est RENVOYÉ par l'API : jamais de passwordHash !
export interface IPublicUser {
  id: number;
  username: string;
  email: string;
  role: Role;
}

// Deux comptes existent au démarrage :
// - l'admin (identifiants dans config.ts / .env)
// - demo@miniflix.dev / Demo12345 (rôle "user")
export const users: IUser[] = [
  { id: 1, username: "admin", email: ADMIN_EMAIL.toLowerCase(), passwordHash: hashPassword(ADMIN_PASSWORD), role: "admin" },
  { id: 2, username: "demo", email: "demo@miniflix.dev", passwordHash: hashPassword("Demo12345"), role: "user" },
];

let nextUserId = 3;
export function getNextUserId(): number {
  const id = nextUserId;
  nextUserId++;
  return id;
}
