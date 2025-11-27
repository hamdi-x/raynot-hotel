# Raynott Hotels – Backend (Render Ready)

## Local Setup

```bash
cd backend
npm install
cp .env.example .env   # update MONGO_URI
npm start
```

## Render Deployment

1. Push this project to GitHub.
2. On Render, create a **New Web Service**.
3. Select the repo and root `/backend`.
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas URI
6. Deploy – Render will give you a URL like `https://raynott-hotels-api.onrender.com`.
