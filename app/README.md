# React + Vite app

A small single-page React 19 app (Navbar, Hero, Feature grid, Interactive demo, Footer) used as the deployment target for the Terraform + Ansible and Jenkins CI/CD projects.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint     # oxlint
```

## Run in Docker

```bash
docker build -t react-vite-app .
docker run -d -p 8080:80 react-vite-app
```

The `Dockerfile` uses a multi-stage build: dependencies and the Vite build run in `node:20-alpine`, and only the static `dist/` output is copied into an `nginx:alpine` image.
