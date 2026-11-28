import { type Request, type Response } from "express";

// GET /api/health
// Permet de vérifier que le serveur tourne. Premier test de la page Checklist !
export const getHealth = (req: Request, res: Response) => {
  // À FAIRE (mission 1) : répondre 200 avec
  // { message: "API is running.", data: { status: "ok" } }
  //res.status(501).json({ message: "Not implemented yet: GET /api/health" });
  
  res.status(200).json({
    message:"api is running",data:{status:"ok"}
  })
};
