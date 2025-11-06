# School Web App — Starter (React + Spring Boot + MongoDB + Razorpay)

This repository contains a production-ready starter with:

- **Frontend**: Vite + React + Tailwind + React Router
- **Backend**: Spring Boot + Spring Security (JWT) + MongoDB
- **Payments**: Razorpay (create order + webhook verification)
- **Invoices**: Simple PDF generation for receipts
- **Docker**: Dockerfiles and docker-compose for local/prod
- **Docs**: TASKS.md (Jira-style backlog), DEPLOY.md (deployment guide)

> Note: Replace all placeholder environment variables before running (see `.env.example` files).

## Quick Start (Local, Dev)

### 1) Start MongoDB (if not using Docker)
- Install MongoDB or create Atlas cluster.
- Update `backend/src/main/resources/application.properties` or env vars.

### 2) Backend (Spring Boot)
```bash
cd backend
./mvnw spring-boot:run
```

### 3) Frontend (Vite React)
```bash
cd frontend
npm install
npm run dev
```

### 4) Docker Compose (Full stack)
```bash
docker compose up --build
```

Now visit:
- Frontend: http://localhost:5173
- Backend:  http://localhost:8080

## Environment Variables

### Backend
Create `.env` (or set real envs in your host/CI):
```
MONGO_URI=mongodb://mongo:27017/school_db
JWT_SECRET=super_secret_jwt
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
BASE_URL=http://localhost:8080
```

### Frontend
Create `frontend/.env`:
```
VITE_API_BASE=http://localhost:8080
VITE_RAZORPAY_KEY_ID=your_key_id   # publishable key
```

## Folders
- `frontend/` — Vite React app
- `backend/` — Spring Boot app
- `DEPLOY.md` — Nginx, SSL, CI/CD, backups
- `TASKS.md` — detailed milestones

---

**Happy building!** 🎉
