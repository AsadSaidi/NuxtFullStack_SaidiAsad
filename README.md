## Projecte Nuxt + Autenticació + Pel·lícules

Aplicació full‑stack amb **Nuxt 4/3**, **nuxt-auth-utils**, **Drizzle ORM** i **SQLite** per gestionar un catàleg de pel·lícules associades a cada usuari.

### 1. Requisits previs

- **Node.js** 18+ instal·lat.
- Compte de **GitHub** per autenticació OAuth.

### 2. Instal·lació de dependències

Des del directori del projecte:

```bash
npm install
```

### 3. Configuració de variables d'entorn

Crea un fitxer `.env` a l'arrel del projecte amb el següent contingut bàsic (adapta els valors reials):

```bash
# Base de dades SQLite via libsql (exemple local)
DATABASE_URL=file:./db.sqlite
DATABASE_AUTH_TOKEN=

# OAuth GitHub (nuxt-auth-utils)
NUXT_OAUTH_GITHUB_CLIENT_ID=xxx
NUXT_OAUTH_GITHUB_CLIENT_SECRET=yyy
```

També pots omplir els valors directament a `nuxt.config.ts` dins de `runtimeConfig.oauth.github` si ho prefereixes per desenvolupament local.

### 4. Migrations / Drizzle

Després de modificar l'esquema (afegida taula `movies`), executa:

```bash
npx drizzle-kit push
```

Això crearà/actualitzarà la base de dades SQLite amb les taules `users` i `movies`.

### 5. Executar en desenvolupament

```bash
npm run dev
```

Obre `http://localhost:3000` al navegador.

### 6. Flux bàsic de l'aplicació

- Registra't o inicia sessió via:
  - Formulari d'**email/password**, o
  - **GitHub OAuth**.
- Un cop autenticat, seràs redirigit a la pàgina protegida `/admin`, que actua com a **dashboard de pel·lícules**.
- Al dashboard podràs:
  - **Llistar** només les teves pel·lícules (`/api/movies` filtra per `userId`).
  - **Crear** noves pel·lícules mitjançant un formulari validat amb **Zod** (`movieSchema`).
  - **Editar** pel·lícules existents.
  - **Eliminar** pel·lícules.

Els endpoints principals són:

- `GET /api/movies` – Retorna les pel·lícules de l'usuari autenticat.
- `POST /api/movies` – Crea una nova pel·lícula vinculada al `userId` de la sessió.
- `PUT /api/movies/:id` – Actualitza una pel·lícula de l'usuari.
- `DELETE /api/movies/:id` – Elimina una pel·lícula de l'usuari.

Totes aquestes rutes utilitzen `requireUserSession(event)` per garantir que només un usuari autenticat pugui treballar amb les seves pròpies dades.

