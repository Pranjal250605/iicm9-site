# syntax=docker/dockerfile:1

# IICM 9.0 website: static Vite + React build served by nginx.
#   docker build -t iicm9-site .
#   docker run -d -p 8080:8080 --name iicm9-site iicm9-site
# Then open http://<server>:8080

# 1) Build the static site. Runs on the build machine's own architecture;
#    the output is plain HTML/JS/CSS, so it works on any target platform.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2) Serve it. The unprivileged nginx image runs as a non-root user and listens on 8080.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
