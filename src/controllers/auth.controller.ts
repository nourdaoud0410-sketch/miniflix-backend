import { type Request, type Response } from "express";
import { findUserByEmail, createUser, checkCredentials, createSession, toPublicUser } from "../services/auth.service.js";

// POST /api/auth/register   body { "username": "...", "email": "...", "password": "..." }
export const register = (req: Request, res: Response) => {
  // À FAIRE (mission 4) :
  // 1. Lire le corps : const data = req.body;   (attention : il peut être undefined)
  const data=req.body;
  // 2. Vérifier :
  //    - username : texte de 3 à 20 caractères   sinon 400 "Username must be between 3 and 20 characters."
  if (!data || typeof data.username !=="string" ||data.username.length < 3 || data.username.length > 20) {
    res.status(400).json({
      message:"Username must be between 3 and 20 characters"
    });
    return
  }
  //    - email : texte qui contient "@"           sinon 400 "Email must be a valid email address."
  if (!data.email || !data.email.includes("@")) {
    res.status(400).json({
      message:"Email must be a valid email address."
    });
    return
  }

  //    - password : texte d'au moins 8 caractères sinon 400 "Password must be at least 8 characters."
  if (!data.password || data.password.length<8) {
   res.status(400).json({
      message: "Password must be at least 8 characters."
    });return
  }
  // 3. Email déjà utilisé (findUserByEmail)        -> 409 "This email is already used."
  if (findUserByEmail(data.email)) {
    res.status(409).json({
      message: "This email is already used."
    });return;
  }
  // 4. Créer l'utilisateur (createUser)
    const user = createUser(data.username, data.email, data.password);
  // 5. 201 { message: "User registered.", data: toPublicUser(user) }   <- SANS passwordHash !
  res.status(201).json({ message: "User registered.", data: toPublicUser(user)});
};

// POST /api/auth/login   body { "email": "...", "password": "..." }
export const login = (req: Request, res: Response) => {
  // À FAIRE (mission 4) :
  const data=req.body
  // 1. email ou password manquant                 -> 400 "Email and password are required."
  if (!data || !data.email || !data.password) {
    res.status(400).json({
      message: "Email and password are required."
    });return
  }
  // 2. checkCredentials(email, password) échoue   -> 401 "Invalid email or password."
  const user=checkCredentials(data.email,data.password)
   if (!user) {
    res.status(401).json({
      message: "Invalid email or password."
    });return
  }
  //    (même message si l'email n'existe pas ou si le mot de passe est faux : on ne donne pas d'indice)
  // 3. const token = createSession(user.id)
  const token = createSession(user.id)
  // 4. 200 { message: "Logged in.", data: { token, user: toPublicUser(user) } }
  //    Le frontend lit exactement data.token et data.user : respectez ces noms.
  res.status(200).json({message: "Logged in.", data: { token, user: toPublicUser(user)} });
  return;
};
