# Workshop MiniFlix : construire l'API avec Express + TypeScript

Bienvenue dans ce workshop ! Vous allez construire le backend de **MiniFlix**, un petit catalogue de films. Cette fois, pas de Postman : votre API alimente un **vrai site web**. Chaque endpoint que vous terminez se voit immédiatement dans le navigateur (les films s'affichent, la connexion fonctionne, les étoiles se mettent à jour...), et une page **Checklist** vous indique en direct quels tests passent.

Vous retrouverez tout ce que vous avez appris pendant les séances : `express.Router()`, les controllers, les services, les models en mémoire, les codes HTTP, la validation des données et les middlewares. Le projet utilise **exactement les mêmes dépendances** que le projet todos : `express`, `typescript`, `tsx`, `@types/express`, `@types/node`. Rien d'autre.

---

## 1. Installation

Vous aurez besoin de **deux terminaux** : un pour le backend, un pour le frontend.

**Terminal 1 : le backend (ce projet)**

```bash
cd miniflix-backend
npm install
npm run dev
```

Vous devez voir : `MiniFlix API is running at http://localhost:8080/api`

**Terminal 2 : le frontend (fourni par votre formateur)**

```bash
cd miniflix-frontend
npm install
```

Créez un fichier `.env` à la racine du frontend avec cette ligne :

```
VITE_USE_MOCK=false
```

Puis lancez-le :

```bash
npm run dev
```

Ouvrez **http://localhost:5173/dev/checklist** et cliquez sur **« Run tests »**. Au départ, vous obtenez **0 / 24** : c'est normal, rien n'est encore codé ! Chaque test en échec vous dit ce qu'il attendait et ce qu'il a reçu, par exemple :

```
Expected 200 but received 501. Server message: "Not implemented yet: GET /api/health"
```

> Le frontend tourne sur le port 5173 et votre API sur le port 8080. Le frontend envoie ses requêtes `/api/...` à Vite, qui les transmet à `http://localhost:8080` (un « proxy »). Vous n'avez donc **pas besoin de configurer CORS**.

---

## 2. Votre boucle de travail

1. Vous codez un endpoint et vous enregistrez le fichier.
2. `tsx watch` redémarre automatiquement le serveur (regardez le terminal 1).
3. Vous cliquez sur **Run tests** dans la Checklist, ou vous rechargez la page du frontend concernée.
4. Le terminal 1 affiche chaque requête reçue avec son statut, grâce au logger :
   `2026-11-21T10:12:03.120Z | GET | /api/movies?sort=rating&page=1&pageSize=10 | 200 | 3 ms`

**À savoir :** les données sont stockées dans des tableaux en mémoire. **À chaque redémarrage du serveur, tout est remis à zéro** : les comptes créés, les notes, les listes... et les sessions de connexion. Si vous étiez connecté dans le frontend, vous serez donc déconnecté après chaque sauvegarde : reconnectez-vous simplement. C'est normal et c'est le comportement attendu d'un stockage en mémoire.

---

## 3. L'architecture du projet

```
src/
  server.ts                 démarre le serveur (port 8080)            FOURNI
  app.ts                    middlewares + branchement des routes       FOURNI
  config.ts                 PORT, ADMIN_EMAIL, ADMIN_PASSWORD (.env)   FOURNI
  routes/                   URL + méthode -> middlewares -> controller FOURNI
    health.routes.ts        /api/health
    genres.routes.ts        /api/genres
    movies.routes.ts        /api/movies  (+ /:id/ratings)
    auth.routes.ts          /api/auth
    me.routes.ts            /api/me
  controllers/              lire la requête, valider, répondre         À FAIRE
    health.controller.ts
    movies.controller.ts
    ratings.controller.ts
    auth.controller.ts
    me.controller.ts
  services/                 la logique métier                           À FAIRE
    movie.service.ts
    rating.service.ts
    myList.service.ts
    auth.service.ts
  models/                   interfaces + données en mémoire            FOURNI
    movies.models.ts        12 films
    users.models.ts         2 comptes (admin + demo)
    ratings.models.ts       les notes
    lists.models.ts         les listes "My List"
    sessions.models.ts      les jetons de connexion
  middlewares/
    logger.middleware.ts    log de chaque requête                      FOURNI
    auth.middleware.ts      requireAuth, requireAdmin                  À FAIRE
    errors.middleware.ts    404 JSON + gestion des erreurs             À FAIRE
  utils/
    password.ts             hashPassword, verifyPassword              FOURNI
    token.ts                createToken                                FOURNI
    validation.ts           parseId, validateMovieInput                À FAIRE
```

Les **routes sont déjà écrites** : ouvrez les fichiers de `src/routes/` en premier, ils servent de sommaire de toute l'API. Chaque route appelle un controller qui répond pour l'instant `501 Not implemented yet`. Votre travail consiste à remplacer ces réponses par le vrai code.

Cherchez **`À FAIRE`** dans le projet (Ctrl+Shift+F dans VS Code) : chaque endroit à compléter est marqué, avec le numéro de la mission et les étapes à suivre.

### Le trajet d'une requête

```
Frontend  --GET /api/movies/3-->  app.ts  -->  movies.routes.ts  -->  [middlewares]  -->  controller  -->  service  -->  model
                                                                                              |
Frontend  <--------------------------- res.status(200).json({ message, data }) --------------+
```

| Couche | Son rôle | Exemple |
|---|---|---|
| **Route** | associe une méthode + une URL à un controller | `router.get("/:id", getMovieById)` |
| **Middleware** | s'exécute avant le controller ; peut bloquer (401, 403) | `requireAuth` vérifie le jeton |
| **Controller** | lit `req.params`, `req.query`, `req.body` ; vérifie les entrées (400) ; choisit le code HTTP ; répond | `getMovieById` |
| **Service** | la logique : chercher, filtrer, trier, calculer, ajouter, supprimer | `findMovieById(id)` |
| **Model** | les interfaces et les tableaux de données | `movies: IMovie[]` |

Une règle simple : **le controller est le seul à utiliser `req` et `res`**. Un service reçoit des valeurs simples (des nombres, des chaînes) et renvoie des données ; il ne connaît pas Express.

---

## 4. Les règles du contrat (à respecter partout)

Le frontend est strict : si la forme de la réponse change, il n'affiche rien. Voici les règles.

**Toutes les réponses sont du JSON, de la forme `{ message, data }` :**

```json
{ "message": "Movie fetched.", "data": { "id": 3, "title": "Paper Lanterns", "...": "..." } }
```

**Les erreurs ont seulement un `message`, avec le bon code HTTP :**

```json
{ "message": "Movie not found." }
```

**Les codes HTTP utilisés :**

| Code | Signification | Quand ? |
|---|---|---|
| 200 | OK | lecture, modification ou suppression réussie |
| 201 | Created | quelque chose a été créé (compte, note, film, entrée de liste) |
| 400 | Bad Request | données invalides (id `abc`, mot de passe trop court, note de 9...) |
| 401 | Unauthorized | pas de jeton, ou jeton invalide |
| 403 | Forbidden | connecté, mais pas le droit (un utilisateur normal sur une route admin) |
| 404 | Not Found | la ressource ou la route n'existe pas |
| 409 | Conflict | doublon (email déjà utilisé, film déjà noté, film déjà dans la liste) |
| 500 | Internal Server Error | bug dans votre code |

**Rappels techniques (Express 5 + TypeScript) :**

- **`return` après chaque réponse d'erreur.** Sans `return`, le code continue et tente de répondre une deuxième fois (erreur `Cannot set headers after they are sent`).
- **Tout ce qui vient de l'URL est du texte.** `req.params.id` vaut `"3"` (pas `3`), et `req.query.page` vaut `"2"`. Convertissez avec `Number(...)` ou `parseId(...)`.
- **`req.body` peut être `undefined`** si la requête n'a pas de corps : écrivez `req.body ?? {}` ou `req.body?.value`.
- **Imports avec `.js`** : comme dans le projet todos, on écrit `from "../services/movie.service.js"` même si le fichier est en `.ts`.
- **Les tableaux des models sont des `const` exportées.** Depuis un autre fichier, vous ne pouvez pas écrire `movies = movies.filter(...)`. Pour supprimer, utilisez `findIndex` puis `splice(index, 1)`.
- **Aucune nouvelle dépendance** : tout se fait avec Express et les modules intégrés à Node.js.

---

## 5. Les missions

Faites les missions **dans l'ordre** : chacune s'appuie sur les précédentes. Pour chaque mission, vous trouverez les fichiers à modifier, les tests de la Checklist qui doivent passer au vert, et ce que vous devez voir dans le frontend.

### Mission 1 : le serveur répond (et toujours en JSON)

**Fichiers :** `controllers/health.controller.ts`, `middlewares/errors.middleware.ts`
**Tests :** 1, 23, 24

1. `GET /api/health` doit répondre `200` avec `{ message: "API is running.", data: { status: "ok" } }`.
2. `notFoundHandler` : quand aucune route ne correspond (`GET /api/nope`), Express renvoie par défaut une **page HTML**. Le frontend ne sait pas lire du HTML : répondez `404` en JSON.
3. `errorHandler` : si le client envoie un JSON mal formé (`{bad json`), `express.json()` lève une `SyntaxError`. Répondez `400` en JSON. Pour toute autre erreur : `console.error(err)` puis `500` en JSON.

**Indice :** `err instanceof SyntaxError` vous dit si c'est une erreur de JSON. Pour le message 404, `req.method` et `req.originalUrl` sont utiles.

**Pourquoi c'est important :** sans ces deux gestionnaires, une seule erreur dans votre API affiche dans le frontend « The server did not return JSON ».

### Mission 2 : un film, les genres et les ids invalides

**Fichiers :** `utils/validation.ts` (`parseId`), `services/movie.service.ts` (`findAllGenres`, `findMovieById`), `controllers/movies.controller.ts` (`getGenres`, `getMovieById`)
**Tests :** 5, 6, 7

1. Écrivez `parseId` : `"12"` donne `12`, mais `"abc"`, `"0"`, `"-3"` et `"1.5"` donnent `null`. Vous la réutiliserez dans presque tous les controllers.
2. `GET /api/genres` renvoie la liste des genres **sans doublons et triée** : `["Action", "Adventure", "Animation", ...]`.
3. `GET /api/movies/:id` : `400` si l'id est invalide, `404` si le film n'existe pas, `200` sinon.

**Dans le frontend :** ouvrez http://localhost:5173/movies/1 : la page détail du film s'affiche. Essayez `/movies/999` (message « Movie not found ») et `/movies/abc`.

**Piège classique :** `Number("abc")` ne lève pas d'erreur, il renvoie `NaN`. Et `Number.isInteger(NaN)` vaut `false`.

### Mission 3 : la page d'accueil (recherche, filtre, tri, pagination)

**Fichiers :** `controllers/movies.controller.ts` (`getMovies`), `services/movie.service.ts` (`searchMovies`)
**Tests :** 2, 3, 4

C'est la mission la plus riche. Le frontend appelle par exemple :

```
GET /api/movies?q=the&genre=Drama&sort=rating&page=1&pageSize=10
```

| Paramètre | Valeur par défaut | Règle | Erreur |
|---|---|---|---|
| `q` | `""` | le titre contient `q`, sans tenir compte des majuscules | |
| `genre` | `""` (tous) | `movie.genres` contient exactement ce genre | |
| `sort` | aucun tri | `rating` (meilleure note d'abord), `year` (plus récent d'abord), `title` (A à Z) | 400 si autre valeur |
| `page` | `1` | entier >= 1 | 400 |
| `pageSize` | `10` | entier entre 1 et 50 | 400 |

La réponse contient une **page** de résultats :

```json
{
  "message": "Movies fetched.",
  "data": { "items": [ ...10 films... ], "page": 1, "pageSize": 10, "total": 12, "totalPages": 2 }
}
```

**Répartition du travail :** le controller lit et vérifie les paramètres (les erreurs 400), puis appelle `searchMovies(...)`. Le service filtre, trie et découpe.

**Indices :**
- Comptez `total` **après** le filtrage mais **avant** le découpage.
- La page 2 avec `pageSize` 10 correspond à `slice(10, 20)`.
- Trier : `result.sort((a, b) => b.year - a.year)` (décroissant), `a.title.localeCompare(b.title)` (alphabétique).
- `filter()` renvoie un nouveau tableau : le trier ne modifie pas le tableau `movies` d'origine. Ne faites jamais `movies.sort(...)` directement !

**Dans le frontend :** la page d'accueil affiche enfin les films ! Testez la recherche, les puces de genres, le tri et les boutons Previous / Next.

### Mission 4 : inscription et connexion

**Fichiers :** `services/auth.service.ts` (tout sauf `findUserByToken`), `controllers/auth.controller.ts`
**Tests :** 8, 9, 10, 11

**`POST /api/auth/register`** avec `{ "username": "sara", "email": "sara@test.dev", "password": "motdepasse" }`

- `username` de 3 à 20 caractères, `email` qui contient `@`, `password` d'au moins 8 caractères : sinon `400`.
- Email déjà utilisé, **sans tenir compte des majuscules** (`Demo@MiniFlix.dev` = `demo@miniflix.dev`) : `409`.
- Succès : `201`, avec l'utilisateur **sans `passwordHash`** (utilisez `toPublicUser`).

**`POST /api/auth/login`** avec `{ "email": "...", "password": "..." }`

- Champ manquant : `400`. Email inconnu **ou** mauvais mot de passe : `401` avec le même message (on ne dit pas à un pirate lequel des deux est faux).
- Succès : `200` avec **exactement** cette forme, sinon le frontend ne trouve pas le jeton :

```json
{ "message": "Logged in.", "data": { "token": "3b241101-e2bb-...", "user": { "id": 3, "username": "sara", "email": "sara@test.dev", "role": "user" } } }
```

**Les outils fournis :** `hashPassword(password)` pour enregistrer le mot de passe, `verifyPassword(password, user.passwordHash)` pour le vérifier, `createToken()` pour générer le jeton. Une session `{ token, userId }` est ajoutée au tableau `sessions` à chaque connexion.

**Dans le frontend :** créez un compte sur `/register`, puis connectez-vous sur `/login`. Votre nom apparaît en haut à droite. Comptes existants : `admin@miniflix.dev` / `Admin12345` et `demo@miniflix.dev` / `Demo12345`.

**Règle d'or :** ne renvoyez **jamais** `passwordHash`, ni ici, ni ailleurs. Le test 8 le vérifie.

### Mission 5 : protéger les routes (middleware `requireAuth`)

**Fichiers :** `middlewares/auth.middleware.ts` (`requireAuth`), `services/auth.service.ts` (`findUserByToken`), `controllers/me.controller.ts` (`getMe`)
**Tests :** 12, 13

Après la connexion, le frontend envoie le jeton dans **chaque** requête :

```
Authorization: Bearer 3b241101-e2bb-4255-8caf-4136c566a962
```

`requireAuth` doit :

1. lire `req.headers.authorization` ;
2. répondre `401` s'il est absent ou ne commence pas par `"Bearer "` ;
3. extraire le jeton et retrouver l'utilisateur avec `findUserByToken(token)` (session, puis utilisateur) ;
4. répondre `401` si personne ne correspond ;
5. sinon, ranger l'utilisateur dans `res.locals.user`, puis appeler `next()`.

Ensuite, dans n'importe quel controller d'une route protégée, `getCurrentUser(res)` vous donne l'utilisateur connecté. `GET /api/me` le renvoie (sans `passwordHash`).

**Observez :** dans `me.routes.ts`, la ligne `router.use(requireAuth)` protège d'un coup toutes les routes `/api/me/...`. Dans `movies.routes.ts`, le middleware est ajouté route par route.

**Dans le frontend :** rechargez la page en étant connecté : vous restez connecté (le frontend appelle `GET /api/me` au démarrage).

### Mission 6 : « My List »

**Fichiers :** `services/myList.service.ts`, `controllers/me.controller.ts` (`getMyList`, `addToMyList`, `removeFromMyList`)
**Tests :** 14, 15, 16

| Route | Succès | Erreurs |
|---|---|---|
| `GET /api/me/list` | 200, tableau de **films complets** | 401 |
| `POST /api/me/list/:movieId` | 201, la liste mise à jour | 400 id invalide, 404 film inconnu, 409 déjà dans la liste |
| `DELETE /api/me/list/:movieId` | 200, la liste mise à jour | 400, 404 film inconnu ou absent de la liste |

**Attention :** le tableau `lists` contient des entrées `{ userId, movieId }`, mais l'API doit renvoyer des **films** (`IMovie[]`). Le service `findUserList` fait la conversion avec `findMovieById`.

**Dans le frontend :** connectez-vous, cliquez sur les cœurs des affiches, puis ouvrez la page **My List**. Le compte `demo` a déjà 2 films dans sa liste au démarrage.

### Mission 7 : noter un film

**Fichiers :** `services/rating.service.ts`, `controllers/ratings.controller.ts`
**Tests :** 17, 18, 19

`POST /api/movies/:id/ratings` avec `{ "value": 4 }` (connecté).

Vérifiez **dans cet ordre** : id invalide (`400`), film inconnu (`404`), `value` qui n'est pas un entier de 1 à 5 (`400`), film déjà noté par cet utilisateur (`409`). En cas de succès, enregistrez la note, **recalculez** `ratingAverage` et `ratingCount` du film, puis répondez `201` avec le film mis à jour.

**Indice :** moyenne arrondie à une décimale : `Math.round(moyenne * 10) / 10` (4.666 devient 4.7). `Number.isInteger(4.5)` vaut `false`, et `Number.isInteger("4")` aussi.

**Dans le frontend :** sur la page d'un film, cliquez sur les étoiles. La moyenne change, et une deuxième tentative affiche « You already rated this movie. ».

### Mission 8 : l'espace administrateur

**Fichiers :** `middlewares/auth.middleware.ts` (`requireAdmin`), `utils/validation.ts` (`validateMovieInput`), `services/movie.service.ts` (`insertMovie`, `replaceMovie`, `removeMovie`), `controllers/movies.controller.ts` (`createMovie`, `updateMovie`, `deleteMovie`)
**Tests :** 20, 21, 22

1. `requireAdmin` : si `getCurrentUser(res).role` n'est pas `"admin"`, répondez `403`. Il est toujours placé **après** `requireAuth` : l'ordre des contrôles est donc 401, puis 403, puis 400 / 404.
2. `validateMovieInput` vérifie le corps envoyé :

```json
{ "title": "Dune Road", "year": 2024, "genres": ["Drama", "Adventure"], "durationMinutes": 118, "synopsis": "...", "posterUrl": "https://..." }
```

3. `POST /api/movies` : `201` avec le film créé (nouvel id, `ratingAverage: 0`, `ratingCount: 0`).
4. `PUT /api/movies/:id` : `200` avec le film modifié. L'id et les notes ne changent pas.
5. `DELETE /api/movies/:id` : `200` avec le film supprimé. Pensez aussi à retirer ses notes et ses entrées dans les listes.

**Dans le frontend :** connectez-vous avec le compte admin : le lien **Admin** apparaît. Ajoutez, modifiez et supprimez des films. Vos messages d'erreur 400 s'affichent directement dans le formulaire (essayez une année à 3000). `PUT` n'est pas testé par la Checklist : vérifiez-le avec le bouton crayon.

**Bravo !** Si vous voyez **24 / 24 passed**, votre API respecte entièrement le contrat.

---

## 6. Récapitulatif : tests de la Checklist par mission

| Mission | Sujet | Tests |
|---|---|---|
| 1 | Health + erreurs JSON | 1, 23, 24 |
| 2 | Un film, genres, ids invalides | 5, 6, 7 |
| 3 | Liste des films | 2, 3, 4 |
| 4 | Inscription, connexion | 8, 9, 10, 11 |
| 5 | Middleware `requireAuth`, `/me` | 12, 13 |
| 6 | My List | 14, 15, 16 |
| 7 | Notes | 17, 18, 19 |
| 8 | Admin | 20, 21, 22 |

Certains tests dépendent des précédents (par exemple, les tests de My List ont besoin d'un jeton obtenu au test 10). S'il manque une donnée, le test affiche « Skipped: depends on a previous test » : corrigez d'abord le test dont il dépend.

---

## 7. Bonus (pour aller plus loin)

- **Ajoutez votre propre test** dans `src/pages/ChecklistPage.tsx` du frontend : il suffit d'ajouter un objet au tableau `TESTS` (un exemple est donné en commentaire).
- **`POST /api/auth/logout`** (connecté) : supprimez la session du jeton envoyé, répondez `200`. Vérifiez ensuite que `GET /api/me` avec ce jeton renvoie `401`.
- **`GET /api/stats`** : `{ totalMovies, totalUsers, totalRatings, bestMovie }`.
- **Expiration des sessions** : ajoutez un champ `createdAt` aux sessions et refusez (401) un jeton de plus d'une heure. Le frontend vous renverra automatiquement vers la page de connexion.
- **Sauvegarde sur disque** : avec le module intégré `node:fs`, enregistrez les tableaux dans un fichier JSON pour que les données survivent aux redémarrages.
- **`PATCH /api/movies/:id`** : une modification partielle (seulement les champs envoyés).

---

## 8. Problèmes fréquents

**La Checklist affiche « Network error ... Is your backend running? »**
Votre serveur n'est pas lancé, ou il a planté (lisez le terminal 1). Vérifiez aussi qu'il écoute bien sur le port **8080**.

**Le bouton « Run tests » est grisé avec « Mock mode is on »**
Le frontend utilise encore ses fausses données. Mettez `VITE_USE_MOCK=false` dans le `.env` du **frontend**, puis redémarrez `npm run dev` côté frontend.

**« The server did not return JSON. Check your backend error handler. »**
Votre API a renvoyé une page HTML : soit la route n'existe pas (mission 1, `notFoundHandler`), soit votre code a levé une erreur (mission 1, `errorHandler`). Regardez le terminal : l'erreur y est affichée.

**`Error: Not implemented yet: findMovieById` dans le terminal**
Votre controller appelle une fonction de service que vous n'avez pas encore écrite. Complétez-la.

**`Cannot set headers after they are sent to the client`**
Il manque un `return` après un `res.status(...).json(...)`.

**Connexion réussie, mais le frontend reste déconnecté ou reçoit 401**
La réponse de login doit être `{ message, data: { token, user } }` : vérifiez les noms. Vérifiez aussi que `requireAuth` lit bien `req.headers.authorization` et retire le préfixe `"Bearer "`.

**Les films ne s'affichent pas alors que le statut est 200**
Vérifiez la forme : `data` doit contenir `{ items, page, pageSize, total, totalPages }`, et les champs des films doivent avoir exactement les noms de `IMovie`.

**Je suis déconnecté à chaque fois que j'enregistre un fichier**
C'est normal : le serveur redémarre et les sessions (en mémoire) sont effacées. Reconnectez-vous.

**Les identifiants admin ne fonctionnent pas dans la Checklist**
Les deux champs en haut de la page Checklist doivent correspondre à `ADMIN_EMAIL` et `ADMIN_PASSWORD` (dans `src/config.ts` ou dans votre fichier `.env`). Par défaut : `admin@miniflix.dev` / `Admin12345`.

---

## 9. Annexe : le contrat complet de l'API

Préfixe : `/api`. Réponses : `{ message, data }`. Erreurs : `{ message }`.

| Méthode | Route | Accès | Corps / paramètres | Succès | Erreurs |
|---|---|---|---|---|---|
| GET | `/health` | public | | 200 `{ status: "ok" }` | |
| GET | `/genres` | public | | 200 `string[]` | |
| GET | `/movies` | public | `q`, `genre`, `sort`, `page`, `pageSize` | 200 page de films | 400 |
| GET | `/movies/:id` | public | | 200 film | 400, 404 |
| POST | `/auth/register` | public | `{ username, email, password }` | 201 utilisateur public | 400, 409 |
| POST | `/auth/login` | public | `{ email, password }` | 200 `{ token, user }` | 400, 401 |
| GET | `/me` | connecté | | 200 utilisateur public | 401 |
| GET | `/me/list` | connecté | | 200 films | 401 |
| POST | `/me/list/:movieId` | connecté | | 201 films (liste mise à jour) | 400, 401, 404, 409 |
| DELETE | `/me/list/:movieId` | connecté | | 200 films (liste mise à jour) | 400, 401, 404 |
| POST | `/movies/:id/ratings` | connecté | `{ value: 1..5 }` | 201 film | 400, 401, 404, 409 |
| POST | `/movies` | admin | champs du film | 201 film | 400, 401, 403 |
| PUT | `/movies/:id` | admin | champs du film | 200 film | 400, 401, 403, 404 |
| DELETE | `/movies/:id` | admin | | 200 film supprimé | 400, 401, 403, 404 |

Les interfaces exactes (`IMovie`, `IPublicUser`, `IMoviePage`) se trouvent dans `src/models/`.

Bon workshop !
