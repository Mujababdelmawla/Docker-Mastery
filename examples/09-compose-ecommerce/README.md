# Example 09 — Realistic Multi-Service App (Frontend + API + Postgres + Redis)

This is the "put it all together" example. One `docker-compose up` spins up **four** containers that all know how to find each other — no manual networking, no manual IP addresses.

```
frontend (Node)  ───▶  api (Flask)  ───▶  db (Postgres)
                              │
                              └────▶  cache (Redis)
```

## Services

| Service | Image / Build | Port | Role |
|---|---|---|---|
| `frontend` | built from `./frontend` (Node.js) | 3000 | Simple web page showing it can see the API's address |
| `api` | built from `./api` (Flask) | 5000 | Returns JSON, knows its "database" connection string |
| `db` | `postgres:14` | — | The database (data persisted via a volume) |
| `cache` | `redis:7` | 6379 | An in-memory cache layer |

## Run it

```bash
docker-compose up --build
```

Then visit:
- `http://localhost:3000` — the frontend page
- `http://localhost:5000` — the API's JSON response

## What to notice

1. **`depends_on`** controls startup order — `api` won't start until `db` and `cache` are at least starting up. (Note: `depends_on` controls *order*, not full "readiness" — a truly production-grade setup would add a healthcheck/retry loop in the app itself too.)
2. **Service name = hostname.** The `api` service connects to `postgres://user:pass@db:5432/shop` — using `db` as the hostname, not an IP address. Compose's automatically-created network resolves `db` to the right container every time.
3. **The environment variables travel with the service definition** — `API_URL=http://api:5000` is injected into the `frontend` container, and it uses that instead of a hardcoded address.
4. **The volume `db-data`** ensures Postgres's data survives even if you tear down and recreate the containers with `docker-compose down` (as long as you don't add `--volumes`).

## Tear it down

```bash
docker-compose down          # stops + removes containers and the default network, KEEPS the db-data volume
docker-compose down --volumes # also wipes the database data
```

## Scale the frontend (just to see it work)

```bash
docker-compose up --scale frontend=3
```

This starts 3 instances of the `frontend` service. (Note: without a load balancer in front, you'd need to address each instance individually — Compose alone doesn't load-balance for you; this flag mainly demonstrates the mechanic.)

📖 Related reading: [docs/10-docker-compose.md](../../docs/10-docker-compose.md), [docs/08-networking.md](../../docs/08-networking.md)
