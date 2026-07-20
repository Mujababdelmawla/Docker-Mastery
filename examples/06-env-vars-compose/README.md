# Example 06 — Environment Variables with Docker Compose

Shows how to keep configuration **out** of your code/image and inject it at runtime via a `.env` file + Compose.

## Files

- `app.py` — reads a `GREETING` environment variable (falls back to a default if not set)
- `Dockerfile` — a minimal image that just runs `app.py`
- `docker-compose.yml` — builds the image and passes environment variables through
- `.env.example` — copy this to `.env` before running (real `.env` files should never be committed to git)

## Run it

```bash
cp .env.example .env
docker-compose up
```

## Expected output

```
Hello from Anees
```

## Try changing the greeting without touching any code

Edit `.env`:
```
GREETING=Hello from a totally different message!
PORT=5000
```

Then:
```bash
docker-compose up --build
```

Notice: **zero code changes**, **zero Dockerfile changes** — only the `.env` file changed, yet the app's behavior changed. This is exactly why environment variables matter: the same image can behave differently across dev/staging/production just by swapping which `.env` file (or which real environment variables) it's given at runtime.

## Why `${PORT}:${PORT}` in the compose file?

```yaml
ports:
  - "${PORT}:${PORT}"
```

Compose substitutes `${PORT}` from your `.env` file at startup — so if you change `PORT=8080` in `.env`, the port mapping updates automatically without editing the YAML file itself.

📖 Related reading: [docs/10-docker-compose.md](../../docs/10-docker-compose.md)
