# Práctica Final DevOps – CI/CD con GitHub Actions

Aplicación web "Hola Mundo" en Node.js (Express) con pipeline CI/CD completo.

## Estructura
```
├── src/app.js, src/server.js   # Aplicación
├── tests/app.test.js           # Prueba unitaria (Jest + Supertest)
├── Dockerfile                  # Imagen Docker
└── .github/workflows/ci-cd.yml # Pipeline de GitHub Actions
```

## Ejecutar localmente
```bash
npm install
npm test
npm start            # http://localhost:3000
```

## Ejecutar con Docker
```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

## Pipeline (se ejecuta en cada push a `main`)
1. **test**: instala dependencias (`npm ci`) y ejecuta las pruebas.
2. **docker**: construye la imagen y la sube a Docker Hub.
3. **deploy**: dispara el despliegue en Render.

## Configuración necesaria

### 1. Docker Hub
Crea un Access Token en Docker Hub → Account Settings → Security.

### 2. Render
1. New → **Web Service** conectado al repositorio (Runtime **Docker**).
2. Copia el **Service ID** (`srv-...`) y genera una **API Key** (`rnd_...`) en Account Settings → API Keys.

### 3. Secrets en GitHub
Repo → Settings → Secrets and variables → Actions → New repository secret:

| Secret | Valor |
|---|---|
| `DOCKERHUB_USERNAME` | Tu usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Token de acceso de Docker Hub |
| `RENDER_SERVICE_ID` | ID del servicio en Render (`srv-...`) |
| `RENDER_API_KEY` | API Key de Render (`rnd_...`) |

## Subir a GitHub
```bash
git init
git add .
git commit -m "Práctica final DevOps"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/hola-mundo-devops.git
git push -u origin main
```
