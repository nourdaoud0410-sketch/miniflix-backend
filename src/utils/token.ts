import { randomUUID } from "node:crypto";

// Fourni : génère un jeton de connexion aléatoire et impossible à deviner,
// ex. "3b241101-e2bb-4255-8caf-4136c566a962".
// Le jeton est enregistré dans le tableau "sessions" (src/models/sessions.models.ts)
// avec l'id de l'utilisateur. (Dans un projet réel, on utilise souvent un JWT signé.)
export function createToken(): string {
  return randomUUID();
}
