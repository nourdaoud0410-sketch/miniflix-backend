import { type Request, type Response } from "express";
import { findAllGenres, findMovieById, searchMovies, insertMovie, replaceMovie, removeMovie } from "../services/movie.service.js";
import { parseId, validateMovieInput } from "../utils/validation.js";

// Rôle d'un controller : lire la requête (params, query, body), vérifier les entrées (400),
// appeler le service, choisir le bon code HTTP et répondre { message, data }.

// GET /api/genres
export const getGenres = (req: Request, res: Response) => {
  // À FAIRE (mission 2) : 200 { message: "Genres fetched.", data: findAllGenres() }
  res.status(200).json({
    message: "Genres fetched.", data: findAllGenres()
  })
  
};

// GET /api/movies?q=harbor&genre=Drama&sort=rating&page=1&pageSize=10
export const getMovies = (req: Request, res: Response) => {
  // À FAIRE (mission 3) :
  // 1. Lire req.query.q, genre et sort (texte, "" si absent) ; page (défaut 1) et pageSize (défaut 10)
  const q=String(req.query.q||"");
  const genre=String(req.query.genre||"");
  const sort=String(req.query.sort||"");
  const page=Number(req.query.page ||1);
  const pageSize=Number(req.query.pageSize||10);
  //    Attention : tout ce qui vient de req.query est du TEXTE -> Number(...) pour page et pageSize.
  // 2. Vérifier :
  //    - page entier >= 1                    sinon 400 "page must be an integer greater than or equal to 1."
  if (page<1 || !Number.isInteger(page)){
    res.status(400).json({message:"page must be an integer greater than or equal to 1."})
    return;
  }
  //    - pageSize entier entre 1 et 50       sinon 400 "pageSize must be an integer between 1 and 50."
  if (pageSize<1 || pageSize>50 || !Number.isInteger(pageSize)){
    res.status(400).json({message:"pageSize must be an integer between 1 and 50."})
    return;
  }
  //    - sort vide ou "rating"|"year"|"title" sinon 400 "sort must be one of: rating, year, title."
  if (sort!=="" && sort!=="rating" && sort!=="year" && sort!=="title"){
    res.status(400).json({message:"sort must be one of: rating, year, title."})
    return;
  }
  const data=searchMovies({q,genre,sort,page,pageSize});
  // 3. 200 { message: "Movies fetched.", data: searchMovies({ q, genre, sort, page, pageSize }) }
  res.status(200).json({message:"Movies fetched",data: data});
  return;
  
};

// GET /api/movies/:id
export const getMovieById = (req: Request, res: Response) => {
  // À FAIRE (mission 2) :
  // - parseId(req.params.id) renvoie null -> 400 "Invalid movie id."
  // - film introuvable                    -> 404 "Movie not found."
  // - sinon                               -> 200 { message: "Movie fetched.", data: movie }
  const id=parseId(req.params.id)
  if (id==null){
    res.status(400).json({messge:"invalid movie id"});
    return;
  }
  
};

// POST /api/movies   (admin)
export const createMovie = (req: Request, res: Response) => {
  // À FAIRE (mission 8) :
  // - validateMovieInput(req.body) renvoie un message -> 400 avec ce message
  // - sinon -> 201 { message: "Movie created.", data: insertMovie(req.body) }
   const error = validateMovieInput(req.body);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const movie = insertMovie(req.body);

  return res.status(201).json({
    message: "Movie created.",
    data: movie
  });
};

// PUT /api/movies/:id   (admin)
export const updateMovie = (req: Request, res: Response) => {
  // À FAIRE (mission 8) : id invalide -> 400 | film introuvable -> 404 | corps invalide -> 400
  // sinon -> 200 { message: "Movie updated.", data: replaceMovie(id, req.body) }
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      message: "Invalid movie id."
    });
  }
  const movie = findMovieById(id);
  if (!movie) {
    return res.status(404).json({
      message: "Movie not found."
    });
  }
  const error = validateMovieInput(req.body);
  if (error) {
    return res.status(400).json({
      message: error
    });
  }
  const updatedMovie = replaceMovie(id, req.body);
  return res.status(200).json({
    message: "Movie updated.",
    data: updatedMovie
  });
};

// DELETE /api/movies/:id   (admin)
export const deleteMovie = (req: Request, res: Response) => {
  // À FAIRE (mission 8) : id invalide -> 400 | film introuvable -> 404
  // sinon -> 200 { message: "Movie deleted.", data: <le film supprimé> }
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      message: "Invalid movie id."
    });
  }
  const movie = removeMovie(id);
  if (!movie) {
    return res.status(404).json({
      message: "Movie not found."
    });
  }
  return res.status(200).json({
    message: "Movie deleted.",
    data: movie
  });
};
