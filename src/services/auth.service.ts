import { users, getNextUserId, type IUser, type IPublicUser } from "../models/users.models.js";
import { sessions } from "../models/sessions.models.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createToken } from "../utils/token.js";

// Retire le passwordHash avant d'envoyer un utilisateur dans une réponse.
// RÈGLE D'OR : une API ne renvoie JAMAIS un mot de passe, ni même son hash.
export function toPublicUser(user: IUser): IPublicUser {
  // À FAIRE (mission 4) : renvoyer un NOUVEL objet { id, username, email, role }

  return{
    id:user.id,
    username:user.username,
    email:user.email,
    role:user.role
  }
}

// Cherche un utilisateur par email, sans tenir compte des majuscules ("Demo@MiniFlix.dev" = "demo@miniflix.dev").
export function findUserByEmail(email: string): IUser | undefined {
  // À FAIRE (mission 4) : users.find(...) en comparant les emails en minuscules
  return users.find(user => user.email.toLowerCase()===email.toLowerCase())
}

// Crée un utilisateur avec le rôle "user" et le renvoie.
export function createUser(username: string, email: string, password: string): IUser {
  // À FAIRE (mission 4) :
  // - id : getNextUserId()
  // - email : enregistré en minuscules
  // - passwordHash : hashPassword(password)   (jamais le mot de passe en clair !)
  // - role : "user"
  const user:IUser={
    id:getNextUserId(),
    username:username,
    email:email.toLowerCase(),
    passwordHash:hashPassword(password),
    role:"user"
  }
  // puis users.push(...) et renvoyer l'utilisateur
  users.push(user);
  return user;
}

// Vérifie email + mot de passe. Renvoie l'utilisateur si c'est correct, sinon undefined.
export function checkCredentials(email: string, password: string): IUser | undefined {
  // À FAIRE (mission 4) : findUserByEmail, puis verifyPassword(password, user.passwordHash)
  const user=findUserByEmail(email)
  if (!user){return undefined;}
  if (!verifyPassword(password, user.passwordHash)) {
    return undefined;
  }
  return user;

}

// Crée une session pour cet utilisateur et renvoie le jeton.
export function createSession(userId: number): string {
  // À FAIRE (mission 4) : const token = createToken(); sessions.push({ token, userId }); return token;
  const token = createToken();
  sessions.push({
    token,
    userId
  });
  return token;

  
}

// Retrouve l'utilisateur à qui appartient ce jeton (utilisé par requireAuth).
export function findUserByToken(token: string): IUser | undefined {
  // À FAIRE (mission 5) : chercher la session dans sessions, puis l'utilisateur dans users avec session.userId
 
  const session = sessions.find(s => s.token === token);

  if (!session) {
    return undefined;
  }

  return users.find(user => user.id === session.userId);
}

