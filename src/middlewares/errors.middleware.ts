import { type Request, type Response, type NextFunction } from "express";

// Gestionnaire 404 : appelé quand AUCUNE route n'a répondu (ex. GET /api/nope).
// Par défaut, Express répond avec une page HTML. Le frontend, lui, attend TOUJOURS du JSON.
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  // À FAIRE (mission 1) : répondre 404 en JSON, par exemple
  // { message: "Route GET /api/nope not found." }   (utilisez req.method et req.originalUrl)
  // Pour l'instant, on laisse Express répondre avec sa page HTML par défaut :
  res.status(404).json({
    message:"route ${req.method}  ${req.originalUrl} not found"

  })
  next();
};

// Gestionnaire d'erreurs : Express le reconnaît parce qu'il a 4 paramètres (err, req, res, next).
// Il reçoit toutes les erreurs levées dans les routes, par exemple quand express.json()
// n'arrive pas à lire un corps JSON mal formé comme "{bad json".
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // À FAIRE (mission 1) :
  // - si err est une SyntaxError (JSON invalide : err instanceof SyntaxError)
  //     -> 400 { message: "Invalid JSON body." }
  // - sinon : afficher l'erreur dans le terminal (console.error)
  //     -> 500 { message: "Internal server error." }
  // Pour l'instant, on laisse Express répondre avec sa page HTML par défaut :
  if (err instanceof SyntaxError){
    res.status(400).json({
      message: "Invalid JSON body."
    })
  }else{ 
    console.error(err);
    res.status(500).json({
        message: "Internal server error."
    })
  }

  next(err);
};
