import { users, getNextUserId, type IUser, type IPublicUser } from "../models/users.models.js";
import { sessions } from "../models/sessions.models.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createToken } from "../utils/token.js";

// Retire le passwordHash avant d'envoyer un utilisateur dans une réponse.
// RÈGLE D'OR : une API ne renvoie JAMAIS un mot de passe, ni même son hash.
export function toPublicUser(user: IUser): IPublicUser {
  // À FAIRE (mission 4) : renvoyer un NOUVEL objet { id, username, email, role }
  throw new Error("Not implemented yet: toPublicUser");
}

// Cherche un utilisateur par email, sans tenir compte des majuscules ("Demo@MiniFlix.dev" = "demo@miniflix.dev").
export function findUserByEmail(email: string): IUser | undefined {
  // À FAIRE (mission 4) : users.find(...) en comparant les emails en minuscules
  throw new Error("Not implemented yet: findUserByEmail");
}

// Crée un utilisateur avec le rôle "user" et le renvoie.
export function createUser(username: string, email: string, password: string): IUser {
  // À FAIRE (mission 4) :
  // - id : getNextUserId()
  // - email : enregistré en minuscules
  // - passwordHash : hashPassword(password)   (jamais le mot de passe en clair !)
  // - role : "user"
  // puis users.push(...) et renvoyer l'utilisateur
  throw new Error("Not implemented yet: createUser");
}

// Vérifie email + mot de passe. Renvoie l'utilisateur si c'est correct, sinon undefined.
export function checkCredentials(email: string, password: string): IUser | undefined {
  // À FAIRE (mission 4) : findUserByEmail, puis verifyPassword(password, user.passwordHash)
  throw new Error("Not implemented yet: checkCredentials");
}

// Crée une session pour cet utilisateur et renvoie le jeton.
export function createSession(userId: number): string {
  // À FAIRE (mission 4) : const token = createToken(); sessions.push({ token, userId }); return token;
  throw new Error("Not implemented yet: createSession");
}

// Retrouve l'utilisateur à qui appartient ce jeton (utilisé par requireAuth).
export function findUserByToken(token: string): IUser | undefined {
  // À FAIRE (mission 5) : chercher la session dans sessions, puis l'utilisateur dans users avec session.userId
  throw new Error("Not implemented yet: findUserByToken");
}
