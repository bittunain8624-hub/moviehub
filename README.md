# 🎬 MovieHub

A modern, premium, **production-style movie discovery web application** built with **Node.js, Express, MongoDB, EJS and Tailwind CSS**.

MovieHub lets visitors browse movies, search by title/actor/director/genre/year, view detailed info, and — most importantly — find **only authorized, legal viewing and download sources** (official streaming, rental and purchase providers). It includes a full admin dashboard for managing the movie library and poster uploads.

> ⚠️ MovieHub does **not** host, scrape or link to any pirated content, torrents or unauthorized file hosts. Every stored link points to an official provider.

---

## ✨ Features

- **Cinematic UI** — dark theme, gradient hero, glassmorphism cards, poster zoom hover, toasts, responsive layout (incl. mobile bottom nav).
- **Homepage** with hero + sections: Trending, Popular, Latest, Top Rated, Action, Comedy, Thriller, Drama, Web Series.
- **Movie cards** with poster, title, year, genre, rating, quality badge and Watch/Details actions.
- **Search** by name / actor / director / genre / year, with live suggestions, filters and sort (rating / year / popularity). No-results page.
- **Movie details** (`/movie/:id`) — backdrop, cast, director, trailer embed, and a list of authorized watch/download sources.
- **Watch page** (`/watch/:id`) — embeds YouTube/Vimeo trailers when permitted, otherwise opens the official provider.
- **External discovery** using the TMDB API (optional key) with a clear distinction between *movie information* and *authorized sources*.
- **Admin dashboard** (`/admin`) — stats, movie table, add/edit/delete, genre management, users, posters, watch links, settings.
- **Poster/backdrop upload** via **Multer** (JPG/JPEG/PNG/WEBP, 5 MB limit, safe random filenames).
- **Auth** — register/login with **bcrypt** password hashing, sessions, and admin authorization. First registered user becomes admin.
- **REST API** — movies, auth, genres, uploads (admin-protected).
- **Security** — input validation, file-type/size limits, secure filenames, rate limiting, env vars, error handling.

---

## 📁 Folder structure

```
moviehub/
├── server.js
├── seed.js
├── package.json
├── .env
├── config/database.js
├── models/ (Movie, User, Genre)
├── controllers/ (movie, auth, upload)
├── middleware/ (auth, admin, upload, rateLimit)
├── routes/ (movie, auth, admin, upload)
├── utils/ (slug, media)
├── views/ (EJS pages + partials + admin/)
├── public/ (css, js, images, uploads/)
└── README.md
```

---

## 🚀 Getting started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env` and adjust if needed. By default the app uses an **in-memory MongoDB** (via `mongodb-memory-server`) so it runs with **zero setup**.

To use a real database instead, set in `.env`:
```
MONGODB_URI=mongodb://127.0.0.1:27017/moviehub
USE_MEMORY_DB=false
```
(Or use a MongoDB Atlas connection string.)

Optional — enable the external "Discover" feature:
```
TMDB_API_KEY=your_tmdb_key
```

### 3. Run
```bash
npm run dev      # nodemon (auto-restart)
# or
npm start        # plain node
```
Open **http://localhost:3000**.

### 4. (Optional) Seed sample data
```bash
npm run seed
```

---

## 👤 Accounts

- Register at `/register`. The **first user** to register is granted the **admin** role automatically.
- Admins get the `/admin` dashboard. Promote/demote later from **Admin → Users**.

---

## 🧪 Testing the features

| Feature | How to test |
| --- | --- |
| Browse / Home | Visit `/` — hero + genre sections. |
| Movies + filters | Visit `/movies` — filter by genre/year, sort by rating/year/popularity, paginate. |
| Latest / Popular | `/latest`, `/popular`. |
| Genres | `/genres`, then a genre like `/genre/action`. |
| Search | Use the header/search box (`/search?q=...`). Live suggestions come from `/api/suggest`. |
| Movie details | Click any card → `/movie/:slug`. |
| Watch | Click **Watch Now** → `/watch/:slug`. Embeds YouTube trailer if available. |
| Discover (external) | `/discover?q=...` — uses TMDB when `TMDB_API_KEY` is set, else local library. |
| Register / Login | `/register`, `/login`. First user = admin. |
| Admin dashboard | `/admin` (as admin) — stats cards. |
| Add movie + upload | `/admin/movies/new` — fill form, upload poster/backdrop (JPG/PNG/WEBP ≤5 MB). |
| Edit / Delete | `/admin/movies` table actions. |
| Genres / Users / Posters / Watch Links / Settings | Sidebar links in `/admin`. |
| REST API | See table below. |

### REST API

| Method | Endpoint | Auth |
| --- | --- | --- |
| GET | `/api/movies` (filters: `q`, `genre`, `year`, `sort`, `page`) | public |
| GET | `/api/movies/search?q=` | public |
| GET | `/api/movies/:id` | public |
| POST | `/api/movies` | admin |
| PUT | `/api/movies/:id` | admin |
| DELETE | `/api/movies/:id` | admin |
| GET | `/api/genres` | public |
| GET | `/api/suggest?q=` | public |
| POST | `/api/auth/register` | public |
| POST | `/api/auth/login` | public |
| POST | `/api/auth/logout` | public |
| POST | `/api/upload/poster` | admin |
| POST | `/api/upload/backdrop` | admin |

Example:
```bash
curl http://localhost:3000/api/movies
curl "http://localhost:3000/api/movies/search?q=neon"
```

---

## 🔒 Security notes

- Passwords are hashed with **bcryptjs**; never stored in plaintext.
- Uploads are restricted to image types and 5 MB; filenames are randomized (no user input in the path).
- Admin API routes require an authenticated admin session.
- Rate limiting is applied site-wide and stricter on the API.
- Secrets live in `.env` (never committed). `.env` is git-ignored.

---

## 📜 Legal & responsible use

MovieHub is a demonstration platform. Only add links to **authorized** providers (Netflix, Prime Video, Apple TV, Disney+, official rental/purchase pages, etc.). Do not add pirated, torrent or unauthorized file-hosting links.
