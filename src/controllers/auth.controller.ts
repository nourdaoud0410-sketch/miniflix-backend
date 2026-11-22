import { type Request, type Response } from "express";
import { findUserByEmail, createUser, checkCredentials, createSession, toPublicUser } from "../services/auth.service.js";

// POST /api/auth/register   body { "username": "...", "email": "...", "password": "..." }
export const register = (req: Request, res: Response) => {
  // À FAIRE (mission 4) :
  // 1. Lire le corps : const data = req.body;   (attention : il peut être undefined)
  // 2. Vérifier :
  //    - username : texte de 3 à 20 caractères   sinon 400 "Username must be between 3 and 20 characters."
  //    - email : texte qui contient "@"           sinon 400 "Email must be a valid email address."
  //    - password : texte d'au moins 8 caractères sinon 400 "Password must be at least 8 characters."
  // 3. Email déjà utilisé (findUserByEmail)        -> 409 "This email is already used."
  // 4. Créer l'utilisateur (createUser)
  // 5. 201 { message: "User registered.", data: toPublicUser(user) }   <- SANS passwordHash !
  res.status(501).json({ message: "Not implemented yet: POST /api/auth/register" });
};

// POST /api/auth/login   body { "email": "...", "password": "..." }
export const login = (req: Request, res: Response) => {
  // À FAIRE (mission 4) :
  // 1. email ou password manquant                 -> 400 "Email and password are required."
  // 2. checkCredentials(email, password) échoue   -> 401 "Invalid email or password."
  //    (même message si l'email n'existe pas ou si le mot de passe est faux : on ne donne pas d'indice)
  // 3. const token = createSession(user.id)
  // 4. 200 { message: "Logged in.", data: { token, user: toPublicUser(user) } }
  //    Le frontend lit exactement data.token et data.user : respectez ces noms.
  res.status(501).json({ message: "Not implemented yet: POST /api/auth/login" });
};
