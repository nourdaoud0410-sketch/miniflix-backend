import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Fourni : hachage des mots de passe avec le module "crypto" intégré à Node.js.
// On ne stocke JAMAIS un mot de passe en clair : seulement son hash.
// (Dans un projet réel, on utilise souvent la bibliothèque bcrypt : le principe est le même.)

// "Admin12345" -> "a3f1...:9bc0..." (sel aléatoire + hash)
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

// Vérifie qu'un mot de passe tapé correspond au hash enregistré. Renvoie true ou false.
export function verifyPassword(password: string, passwordHash: string): boolean {
  const [salt, hash] = passwordHash.split(":");
  const candidate = scryptSync(password, salt, 64);
  return timingSafeEqual(candidate, Buffer.from(hash, "hex"));
}
