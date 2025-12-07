# Backend for Gestion-des-Conges

This backend provides a simple REST API compatible with the existing Angular front-end. It uses Express + Mongoose and provides the following endpoints (base prefix `/api`):

- POST `/api/auth/login` — login and receive JWT
- GET/POST/PUT/PATCH/DELETE `/api/comments` — user CRUD (keeps the legacy `/comments` path used by the front-end)
- GET/POST/PUT/PATCH/DELETE `/api/demandc` — demand CRUD (legacy `/demandc` path)

Quick start:

1. Copy your Mongo connection string to `backend/.env` as `MONGO_URL`.
2. From `backend/` folder run:

```powershell
npm install
npm run seed     # optional, seeds from project db.json
npm start
```

The server will listen on the port set in `.env` (`PORT`, default `3000`).

Notes:

- Passwords are hashed with bcrypt on user creation/update.
- Authentication uses JWT; token expected in `Authorization: Bearer <token>` header.
- To maintain backward compatibility with the current front-end which hits `http://localhost:3000/comments` and `http://localhost:3000/demandc`, configure your front-end to request `http://localhost:3000/api/comments` and `http://localhost:3000/api/demandc` or use a proxy. Alternatively you can change the server to mount routes at root (I left them under `/api` to keep things namespaced).
