Frontend (Vite + React)

Development

1. Install dependencies:
   - npm install
2. Run dev server:
   - npm run dev

The dev server runs on port 3000 by default (configured in `vite.config.js`).

Docker

- Build and run together with backend from repo root:
  - docker-compose up --build

Architecture Notes

- `src/` contains React components. Keep features modular: each feature gets its own folder under `src/features/` with components, hooks and tests.
- Production build served by nginx. The `nginx.conf` proxies `/api/` to `backend:5000` so client-side requests to `/api/...` are forwarded to the backend service when running under Docker Compose.
