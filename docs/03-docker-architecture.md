# 03. Docker Architecture

![Docker Architecture](../diagrams/docker-architecture.svg)

Docker isn't just one program — it's a small system made of a few cooperating pieces. Understanding these pieces is one of the most commonly asked fundamentals in interviews, so let's be precise about each one.

## The four core pieces

### 1. Docker Client
The **Docker Client** is the command-line tool (`docker`) you type commands into. It's nothing more than a CLI tool — when you run a command like `docker run`, `docker pull`, or `docker build`, the client sends that command as an API request to the Docker Daemon. The client itself doesn't do the heavy lifting; it's just how *you* talk to Docker.

### 2. Docker Daemon (`dockerd`)
The **Daemon** is the background process that does all the real work. It:
- Builds images
- Runs and manages containers
- Manages networks
- Manages volumes
- Listens for API requests from the Docker Client (or remote clients)

> ⚠️ **Security note from the practical labs:** when you add a user to the `docker` group (so they can run `docker` commands without `sudo`), you're effectively giving that user root-equivalent power on the host, because the Docker daemon itself runs with root privileges. Be deliberate about who gets added to that group.

### 3. Docker Images & Containers
- **Image** — a read-only, layered blueprint containing your app, its runtime, libraries, and config. Images are built once and can be run anywhere.
- **Container** — a live, running, isolated instance created *from* an image. You can have many containers running from the same image at once, and each is independent of the others.

> **Image = the recipe. Container = the actual dish you cooked from that recipe.** You can cook the same recipe many times (many containers) from one recipe card (one image).

### 4. Registry (e.g. Docker Hub)
A **Registry** is where images are stored and shared — think of it as GitHub, but for Docker images instead of code. **Docker Hub** is the default public registry, but private registries exist too (AWS ECR, GitHub Container Registry, self-hosted registries, etc).

## How the pieces work together (the flow)

```
docker run nginx
     │
     ▼
[Docker Client] ──API call──▶ [Docker Daemon]
                                     │
                    Does it have "nginx" image locally?
                                     │
                     No ──▶ pulls it from [Registry] (Docker Hub)
                                     │
                     Yes ──▶ uses the local copy
                                     │
                                     ▼
                        Creates and starts a [Container]
```

So when you run `docker run nginx`:
1. The **client** sends that command to the **daemon**.
2. The **daemon** checks if the `nginx` image exists locally.
3. If not, it **pulls** the image from the **registry** (Docker Hub by default).
4. The daemon then creates a **container** from that image and starts it.

## The Docker Ecosystem (beyond just `docker run`)

The Docker ecosystem is a whole suite of tools that work together:

| Component | What it does |
|---|---|
| **Docker Engine** | The combination of the Daemon (`dockerd`) + CLI (`docker`) — the core engine that builds and runs containers. |
| **Docker Compose** | A tool for defining and running **multi-container** applications from a single YAML file, instead of many manual `docker run` commands. |
| **Docker Hub / Registry** | Storage and sharing for container images — public and private. |
| **Docker Swarm / Kubernetes** | **Container orchestration** — managing groups of containers at scale, across multiple hosts, with things like auto-restart, load balancing, and scaling. |
| **Docker Desktop** | A GUI application (Windows/macOS) that bundles the Engine, CLI, Compose, and often Kubernetes support into one easy install. |

## Key vocabulary recap

- **Docker Client** → what you type into
- **Docker Daemon** → the engine doing the actual work, in the background
- **Image** → read-only blueprint
- **Container** → live running instance of an image
- **Registry** → where images live and get shared (e.g. Docker Hub)

**Next:** [04. Basic Docker CLI Commands →](04-cli-commands.md)
