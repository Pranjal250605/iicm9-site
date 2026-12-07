# Hosting the IICM 9.0 website with Docker

This is the official website for Inter IIT Cultural Meet 9.0, hosted by IIT Mandi (25–29 December 2026).
It is a **static website** packaged as a Docker image: nginx serving pre-built HTML, JavaScript, CSS, images,
a 3D model and the rulebook PDF.

- No database, no backend, no environment variables, no secrets.
- The container runs as a **non-root** user and listens on port **8080**.
- Image size is about 57 MB (linux/amd64). One container with 0.25 CPU and 128 MB RAM is plenty.

## Option A: load the ready-made image (no internet or source code needed)

You will have received `iicm9-site-2026.12.07-linux-amd64.tar.gz` (about 57 MB) and its `.sha256` checksum.

```bash
shasum -a 256 -c iicm9-site-2026.12.07-linux-amd64.tar.gz.sha256   # optional integrity check
docker load -i iicm9-site-2026.12.07-linux-amd64.tar.gz
docker run -d --name iicm9-site --restart unless-stopped -p 8080:8080 iicm9-site:2026.12.07
```

## Option B: build from the source code

Needs Docker with internet access (to pull the `node` and `nginx` base images and npm packages).

```bash
git clone https://github.com/Pranjal250605/iicm9-site.git
cd iicm9-site
docker compose up -d --build
```

## Check it is running

```bash
curl http://localhost:8080/healthz     # prints: ok
```

Then open `http://<server-address>:8080` in a browser. The container also reports its health to Docker
(`docker ps` shows `healthy`).

## Putting it on a domain with HTTPS

Run the container behind the institute's existing reverse proxy or load balancer, which should handle
HTTPS and forward traffic to port 8080. For example, with nginx on the host:

```nginx
server {
    listen 443 ssl;
    server_name iicm9.iitmandi.ac.in;              # your chosen domain
    # ssl_certificate / ssl_certificate_key as per your setup

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Serve the site at the root of a domain or subdomain** (for example `https://iicm9.iitmandi.ac.in/`).
It cannot live under a sub-path such as `https://iitmandi.ac.in/iicm9/` without being rebuilt for that path.

## What the site loads from outside

Visitors' browsers fetch:

- Fonts from Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`)
- An embedded Google Map on the Contact page

Everything else (pages, images, 3D model, rulebook PDF) is served by the container itself.

## Updating the site

All the text on the site lives in `src/data/` (team, schedule, partners, cups and events). After editing:

```bash
docker compose up -d --build
```

Or, if you were sent a new image file, `docker load` it and restart the container with the new version tag.

## Useful commands

```bash
docker logs -f iicm9-site          # nginx access/error logs
docker restart iicm9-site
docker rm -f iicm9-site            # stop and remove
```

Contact: iicm9.0@iitmandi.ac.in
