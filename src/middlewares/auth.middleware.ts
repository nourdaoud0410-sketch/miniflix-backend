import { type Request, type Response, type NextFunction } from "express";
import { type IUser } from "../models/users.models.js";
import { findUserByToken } from "../services/auth.service.js";

// Middleware "connexion obligatoire". À placer avant un controller dans une route :
//   router.get("/list", requireAuth, getMyList)
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  // À FAIRE (mission 5) :
  // 1. Lire l'en-tête : const header = req.headers.authorization   -> "Bearer 3b24..."
  const header=req.headers.authorization;
  // 2. S'il est absent ou ne commence pas par "Bearer "            -> 401 { message: "Authentication required." }
  if (!header || !header.startsWith("Bearer ")){
    return res.status(401).json({message:"Authoentification required."});
    
  }
  
  // 3. Extraire le jeton (le texte après "Bearer ")
  const token=header.slice("Bearer ".length)
  // 4. Retrouver l'utilisateur avec findUserByToken(token)
  const user=findUserByToken(token)
  // 5. Utilisateur introuvable                                       -> 401 { message: "Invalid or expired token." }
  if (!user) {
  return res.status(401).json({
    message: "Invalid or expired token."
  });}

  // 6. Sinon : res.locals.user = user;  puis  next();
  res.locals.user = user; 
  // N'oubliez pas "return" après chaque res.status(...).json(...) !
  // Pour l'instant, ce middleware laisse tout passer :
  next();
};

// Middleware "admin obligatoire". Toujours placé APRÈS requireAuth :
//   router.post("/", requireAuth, requireAdmin, createMovie)
export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  // À FAIRE (mission 8) :
  // 1. Récupérer l'utilisateur connecté : getCurrentUser(res)
  // 2. Si son rôle n'est pas "admin" -> 403 { message: "Admin access required." }
  // 3. Sinon -> next()
  // Pour l'instant, ce middleware laisse tout passer :
  const user = getCurrentUser(res);
  if (user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required."
    });
  }
  next();
};

// Fourni : récupère l'utilisateur placé dans res.locals.user par requireAuth.
// À utiliser dans les controllers des routes protégées : const user = getCurrentUser(res);
export function getCurrentUser(res: Response): IUser {
  return res.locals.user as IUser;
}
