// Petites fonctions de validation réutilisées par plusieurs controllers.

// Transforme un id venant de l'URL (toujours du texte) en nombre entier positif.
// Exemples attendus :  "12" -> 12   |   "abc" -> null   |   "0" -> null   |   "-3" -> null   |   "1.5" -> null
// Le controller renverra 400 si le résultat est null.
export function parseId(value: unknown): number | null {
  // À FAIRE (mission 2) :
  // 1. Si value n'est pas une chaîne de caractères -> null
  if (typeof value!=="string"){
    return null;
  }
  // 2. Convertir avec Number(value)
  let id=Number(value);
  // 3. Si ce n'est pas un entier (Number.isInteger) ou s'il est < 1 -> null
  if (id<1 || !Number.isInteger(id)){
      return null;
  }
  // 4. Sinon, renvoyer le nombre
    return id;


  
}

// Vérifie le corps d'une requête POST/PUT /api/movies.a
// Renvoie un message d'erreur (le controller répondra 400 avec ce message), ou null si tout est correct.
export function validateMovieInput(body: Record<string, unknown> | undefined): string | null {
  // À FAIRE (mission 8) : vérifier dans cet ordre et renvoyer le premier problème trouvé :
  // - body absent                                       -> "No data provided."
  // - title : chaîne non vide                            -> "title is required."
  // - year : entier entre 1888 et 2100                   -> "year must be an integer between 1888 and 2100."
  // - genres : tableau non vide de chaînes                -> "genres must be a non-empty array of strings."
  // - durationMinutes : entier >= 1                      -> "durationMinutes must be a positive integer."
  // - synopsis : chaîne (peut être vide)                 -> "synopsis must be a string."
  // - posterUrl : chaîne (peut être vide)                -> "posterUrl must be a string."
  // Astuce : typeof body.title === "string", Number.isInteger(body.year), Array.isArray(body.genres)
  if (!body) {
    return "No data provided.";
  }
  if (typeof body.title !== "string" || body.title.trim() === "") {
    return "title is required.";
  }
  if (!Number.isInteger(body.year) || (body.year as number) < 1888 || (body.year as number) > 2100) {
    return "year must be an integer between 1888 and 2100.";
  }
  if (!Array.isArray(body.genres) || body.genres.length === 0) {
    return "genres must be a non-empty array of strings.";
  }
  for (const genre of body.genres) {
    if (typeof genre !== "string") {
      return "genres must be a non-empty array of strings.";
    }
  }
  if (!Number.isInteger(body.durationMinutes) || (body.durationMinutes as number) < 1) {
    return "durationMinutes must be a positive integer.";
  }
  if (typeof body.synopsis !== "string") {
    return "synopsis must be a string.";
  }
  if (typeof body.posterUrl !== "string") {
    return "posterUrl must be a string.";
  }
  return null;
}
