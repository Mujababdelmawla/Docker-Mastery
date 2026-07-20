# 10. Docker Compose

![Compose workflow](../diagrams/compose-workflow.svg)

## What is Docker Compose?

> **Docker Compose** is a tool for defining and running **multi-container** Docker applications using a single YAML configuration file (`docker-compose.yml`).

Instead of running many separate `docker run` commands (one per container, each with its own flags for ports, networks, volumes, environment variables...), you declare your **entire application stack** once, in one file, and bring it all up with a single command.

## Why Compose instead of manual `docker run`?

| Feature | Manual Docker CLI | Docker Compose |
|---|---|---|
| Multi-container setup | Tedious & error-prone | Simple, declared in `docker-compose.yml` |
| Network configuration | Must define manually | Auto-managed internal network per project |
| Port mapping | Manually via CLI flags | Defined in YAML, easy to track |
| Volume setup | Manual `-v` flags | Declared under `volumes:` |
| Scalability (replicas) | Complex scripting | Native: `docker-compose up --scale web=3` |
| Environment variables | Set manually or with `.env` | Cleanly supported and reusable |

## Anatomy of a `docker-compose.yml` file

```yaml
version: "3.8"

services:
  web:
    image: my-web-app:latest
    ports:
      - "5000:5000"
    depends_on:
      - db
    networks:
      - app-network
    volumes:
      - web-data:/var/www/html

  db:
    image: mysql:5.7
    environment:
      MYSQL_ROOT_PASSWORD: rootpass
      MYSQL_DATABASE: mydb
    volumes:
      - db-data:/var/lib/mysql
    networks:
      - app-network

volumes:
  db-data:
  web-data:

networks:
  app-network:
```

### Key components explained

| Component | Purpose |
|---|---|
| `version` | Specifies the Compose file format version (e.g. `"3.8"`) |
| `services` | Defines each container you want to run (e.g. `web`, `db`) |
| `networks` | (Optional) controls how containers can talk to each other |
| `volumes` | (Optional) persists container data outside the container |
| `depends_on` | Controls startup order — here, `web` waits for `db` to start first |

This file creates a container named `web` running your app image, connected to a `db` container running MySQL, both sharing an internal network so `web` can reach `db` simply by using the hostname `db` — no manual IP configuration needed (see [08. Networking](08-networking.md) for why that works).

## The core commands

### `docker-compose up`

- Parses `docker-compose.yml`
- Builds (if needed) and launches **all** specified containers, along with any networks and volumes they need

```bash
docker-compose up
```

### `docker-compose down`

Stops and removes containers and networks created by `up`.

```bash
docker-compose down
```

To also remove volumes (⚠️ this deletes persisted data too):
```bash
docker-compose down --volumes
```

## Environment variables in Compose

Instead of hardcoding sensitive or environment-specific values, pass them dynamically via a `.env` file:

**`.env`**
```
GREETING=Hello from Anees
PORT=5000
```

**`docker-compose.yml`**
```yaml
services:
  app:
    build: .
    ports:
      - "${PORT}:${PORT}"
    environment:
      - GREETING=${GREETING}
```

**Why this matters:**
- Avoids hard-coding sensitive data directly in the compose file.
- Lets you use the **same** compose file across dev, staging, and production — just swap the `.env` file.
- Makes the compose file reusable and easier to maintain.

## Scaling services

```bash
docker-compose up --scale web=3
```

This single command starts **3 instances** of the `web` service, as defined in `docker-compose.yml`. This is useful for:
- Handling increased traffic by running additional instances of a service
- Replicating production-like load in a dev/test environment
- Achieving high availability across services

> Note: scaling with `--scale` typically requires a load balancer in front to actually distribute traffic across the replicas — Compose alone doesn't add one for you.

## Common real-world use cases

- **Microservices architectures** — defining and managing frontend, backend, database, and cache layers together.
- **Local development environments** — spin up everything a developer needs with one command, closely mirroring production.
- **CI/CD testing pipelines** — tools like GitHub Actions, Jenkins, or GitLab CI can spin up a full Compose stack to run integration tests.
- **Staging/QA deployments** — ensures every team tests against an identical environment.

## Full realistic example: an e-commerce demo stack

```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - API_URL=http://api:5000

  api:
    build: ./api
    ports:
      - "5000:5000"
    environment:
      - DATABASE=postgres://user:pass@db:5432/shop
    depends_on:
      - db
      - cache

  db:
    image: postgres:14
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
      - POSTGRES_DB=shop
    volumes:
      - db-data:/var/lib/postgresql/data

  cache:
    image: redis:7
    ports:
      - "6379:6379"

volumes:
  db-data:
```

Notice how the `api` service reaches the database using `db:5432` in its connection string — not an IP address. That works because Compose automatically puts all these services on the same internal network and gives each one a DNS name matching its service name.

**Try it yourself:** [`examples/06-env-vars-compose`](../examples/06-env-vars-compose/) and [`examples/09-compose-ecommerce`](../examples/09-compose-ecommerce/)

**Next:** [11. Security Basics →](11-security.md)
