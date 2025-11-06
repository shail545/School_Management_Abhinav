# Production Deployment Guide

## 1. Build images
```bash
docker compose -f docker-compose.yml build
```

## 2. Environment
- Use a `.env` file at the project root or set env vars in your platform.
- Ensure secrets are stored in a secret manager (AWS SSM/Secrets Manager).

## 3. Reverse Proxy (Nginx)
Typical `/etc/nginx/conf.d/school.conf`:
```
server {
    listen 80;
    server_name example.com www.example.com;

    location /api/ {
        proxy_pass http://backend:8080/;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://frontend:5173/;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Use **Let's Encrypt** with `certbot` to enable HTTPS.

## 4. Database backups
- If self-hosting MongoDB: use `mongodump` nightly and store in object storage (S3/Spaces).
- If using Atlas: enable Scheduled Backups.

## 5. CI/CD basics (GitHub Actions)
- Build & push Docker images to registry on `main`.
- Deploy via SSH or your cloud provider action.

## 6. Scaling
- Use managed MongoDB (Atlas).
- Run backend behind Nginx with multiple replicas.
- Use a CDN (Cloudflare) for static assets.

## 7. Logs & Monitoring
- Spring Boot logs to STDOUT → aggregate with Loki/ELK.
- Health endpoints: `/actuator/health` (enable actuator if needed).
