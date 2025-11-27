# Raynott Hotels – Frontend (Vercel Ready)

## Local Setup

```bash
cd frontend
npm install
npm run dev
```

The app will run on `http://localhost:5173` by default.

It expects the backend API at:

- Local: `http://localhost:5000`
- Production: set `VITE_API_BASE_URL` in environment.

## Vercel Deployment

1. Push repo to GitHub.
2. On Vercel, import the project.
3. Set **Root Directory** = `frontend`.
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Environment Variable:
   - `VITE_API_BASE_URL` = Render backend URL (e.g. `https://raynott-hotels-api.onrender.com`)
7. Deploy.
