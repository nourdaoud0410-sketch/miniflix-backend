// Charge le fichier .env s'il existe. process.loadEnvFile() est intégré à Node.js (20.12+) :
// pas besoin d'installer "dotenv". Sans fichier .env, on garde les valeurs par défaut.
try {
  process.loadEnvFile();
} catch {
  console.log("No .env file found: using default values.");
}

// Port d'écoute : le frontend (proxy Vite) appelle http://localhost:8080
export const PORT: number = Number(process.env.PORT ?? 8080);

// Compte administrateur créé au démarrage (voir src/models/users.models.ts).
// Ce sont ces identifiants qu'il faut saisir en haut de la page /dev/checklist du frontend.
export const ADMIN_EMAIL: string = process.env.ADMIN_EMAIL ?? "admin@miniflix.dev";
export const ADMIN_PASSWORD: string = process.env.ADMIN_PASSWORD ?? "Admin12345";
