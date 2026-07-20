# 13. Interview / Self-Test Questions

These are the 12 checklist questions from the training notes — try answering each one **yourself, out loud or in writing**, before reading the model answer below it. This is the single best way to find out what you actually know versus what you only recognize when you see it.

---

### 1. What is Docker?

Docker is an open-source platform that packages applications and their dependencies into lightweight, portable units called containers, and automates building, shipping, and running them consistently across any environment. It solves the classic "works on my machine" problem by ensuring an app runs the exact same way everywhere — dev, test, or production.

📖 See: [01. Introduction & Containerization](01-introduction-and-containerization.md)

---

### 2. How are containers different from Virtual Machines?

The core difference is what each one virtualizes:
- **VMs** virtualize the **hardware** — each VM has its own full guest OS, running on top of a hypervisor. That's why VMs are heavy (GBs, boot in minutes).
- **Containers** virtualize the **operating system** — all containers on a host share the same host OS kernel, managed by the Docker Engine instead of a hypervisor. That's why containers are lightweight (MBs, boot in seconds/milliseconds).

Isolation in VMs is stronger (full separate OS), while containers offer medium isolation with far better performance and resource efficiency.

📖 See: [02. Containers vs Virtual Machines](02-containers-vs-vms.md)

---

### 3. What is the Docker lifecycle?

The typical lifecycle of an image and container is:

```
Dockerfile → (docker build) → Image → (docker run) → Container (running)
                                                          │
                                          (docker stop) ──┤── (docker start)
                                                          ▼
                                                   Container (stopped)
                                                          │
                                                  (docker rm)
                                                          ▼
                                                      Removed
```

You write a **Dockerfile** (the recipe) → `docker build` turns it into an **image** (the blueprint) → `docker run` creates and starts a **container** (a live instance) → you can `docker stop`/`docker start` it any number of times → `docker rm` permanently deletes the container (the image itself remains until you `docker rmi` it separately). While a container is running, `docker exec` lets you jump inside it for live troubleshooting without restarting it.

📖 See: [04. Basic Docker CLI Commands](04-cli-commands.md)

---

### 4. What are the different Docker components?

- **Docker Client** — the CLI tool you type commands into
- **Docker Daemon (`dockerd`)** — the background engine that actually builds images and runs containers
- **Docker Images** — read-only blueprints
- **Docker Containers** — live, running instances of images
- **Docker Registry** (e.g. Docker Hub) — stores and distributes images
- **Docker Compose** — defines and runs multi-container applications
- **Docker Swarm / Kubernetes** — orchestrates containers at scale across multiple hosts
- **Docker Desktop** — a GUI bundling the engine, CLI, Compose, and often Kubernetes support

📖 See: [03. Docker Architecture](03-docker-architecture.md)

---

### 5. What are the differences between `ADD` and `COPY`?

Both instructions copy files from your build context into the image, but:

| | `COPY` | `ADD` |
|---|---|---|
| Copy local files | ✅ | ✅ |
| Auto-extract local `.tar` archives | ❌ | ✅ |
| Fetch files from a remote URL | ❌ | ✅ |

**Best practice:** default to `COPY` — it's more predictable and explicit. Only reach for `ADD` when you specifically need its auto-extraction or remote-fetch behavior.

📖 See: [05. Dockerfile Deep Dive](05-dockerfile-deep-dive.md)

---

### 6. What are the differences between `CMD` and `ENTRYPOINT`?

- **`CMD`** sets the *default command*, but it's easily overridden by anything passed after the image name in `docker run`.
- **`ENTRYPOINT`** sets a *fixed main executable* that always runs; extra CLI arguments get appended to it rather than replacing it.

A common real-world pattern combines both:
```dockerfile
ENTRYPOINT ["python3"]
CMD ["app.py"]
```
`python3` always runs; `app.py` is just the swappable default argument (`docker run my-image other.py` would run `python3 other.py` instead).

📖 See: [05. Dockerfile Deep Dive](05-dockerfile-deep-dive.md)

---

### 7. What are the networking types in Docker, and explain the default network.

Docker provides three built-in network drivers:

- **Bridge** (the **default**) — Docker creates a private virtual network on the host; containers on the same user-defined bridge network can reach each other **by name**, thanks to Docker's internal DNS. Port mapping (`-p`) is still needed for access from *outside* Docker.
- **Host** — the container shares the host's own network stack directly; no port mapping needed, but you can't run two containers on the same port in this mode.
- **None** — total isolation; the container has no network access at all, useful for security testing.

Because bridge is the default, any container run with a plain `docker run` (no `--network` flag) lands on the default bridge network — though for controlled communication between specific containers, creating a **custom** bridge network (`docker network create my-net`) is the recommended approach, since the default bridge network doesn't support automatic name resolution between containers as reliably as a user-defined one does.

📖 See: [08. Docker Networking](08-networking.md)

---

### 8. Explain how to isolate networking between containers.

There are a few layers to this:

1. **Use separate custom networks** — containers only communicate with others on the **same** Docker network. Two containers on two different networks simply cannot reach each other by default, giving you isolation "for free" through network segmentation. For example, put your public-facing frontend on one network and your database on a separate internal network that only the backend can join.
2. **Use the `none` network driver** — for a container that should have zero network access whatsoever (e.g. running an untrusted or sandboxed workload).
3. **Avoid `host` networking for anything that doesn't need it** — host mode removes network isolation entirely, so only use it when you specifically need that level of access (e.g. some monitoring agents).
4. **Control which ports are exposed externally** — only map (`-p`) the ports that genuinely need outside access; everything else stays reachable only internally, between containers on the same network.

📖 See: [08. Docker Networking](08-networking.md)

---

### 9. What are distroless images in Docker?

A **distroless image** is a minimal Docker image that contains **only the runtime dependencies** an application needs to run — no shell, no package manager, no extra OS utilities. Because there's so little inside the image, there's very little for an attacker to exploit if they ever manage to get inside a running container, and the image itself is much smaller. This is essentially the end goal of the multi-stage build pattern: your final runtime stage should be as close to "distroless" as your app allows.

📖 See: [11. Security Basics](11-security.md)

---

### 10. What is multi-stage build in Docker?

A **multi-stage build** is a Dockerfile pattern that uses **multiple `FROM` instructions** in a single file, where each `FROM` starts a new, independent build stage. Earlier stages can contain all the heavy build tools needed to compile or prepare an application, while the **final** stage starts fresh from a minimal base image and uses `COPY --from=<stage>` to bring across only the finished output it actually needs.

The result: your shipped image contains just the runtime artifacts, not the build tools, compilers, or source files used to create them — producing a dramatically smaller final image (often several times smaller than a single-stage equivalent) with a reduced attack surface. There's no limit to how many stages you can use.

📖 See: [06. Best Practices & Multi-Stage Builds](06-best-practices-and-multistage.md)

---

### 11. What are the real-time challenges in Docker?

Some of the most common real-world issues you'll actually hit:

- **Port/networking mix-ups** — forgetting port mapping, binding an app to `localhost` instead of `0.0.0.0`, or cloud firewall/security-group rules blocking a port even though Docker itself is configured correctly.
- **Containers exiting immediately** — because their main process finished or crashed right away (check `docker logs`).
- **Data loss** — forgetting to attach a volume, so data disappears the moment a container is removed.
- **Bloated images / slow builds** — from missing `.dockerignore`, poor instruction ordering (breaking layer caching), or not using multi-stage builds.
- **Containers unable to communicate** — because they're on different (or default/unspecified) networks instead of a shared custom network.
- **Configuration/secrets leaking into images** — hardcoding environment-specific values instead of injecting them at runtime via environment variables or Compose `.env` files.
- **Security group / firewall misconfiguration on cloud hosts** — Docker's own port mapping can be perfect, but the cloud provider still blocks external access unless you also configure inbound rules there.

📖 See: [12. Real-World Challenges & Troubleshooting](12-real-world-challenges.md)

---

### 12. What steps would you take to secure a container?

- Use **minimal/distroless base images** for production (via multi-stage builds) to shrink the attack surface.
- **Run as a non-root user** inside the container rather than the default root.
- **Never bake secrets** (passwords, API keys, tokens) into the Dockerfile or image — inject them at runtime via environment variables or a secrets manager instead.
- Use a **`.dockerignore`** file to prevent sensitive local files (`.env`, credentials, `.git`) from ever entering the build context.
- Use **access tokens instead of real passwords** when authenticating to registries.
- **Isolate networks** — keep containers that don't need to talk to each other on separate Docker networks, limiting blast radius if one is compromised.
- **Keep images patched** — rebuild regularly against updated base images and scan images for known vulnerabilities (e.g. Trivy, Grype, `docker scan`).
- Be careful with **Docker group membership** on hosts — since the daemon runs as root, adding a user to the `docker` group is effectively granting root-level access to that host.

📖 See: [11. Security Basics](11-security.md)

---

## How to use this page

Come back to this page **after** finishing all the docs and examples, cover the answers, and try writing your own version of each answer from memory. If you can explain all 12 of these clearly, in your own words, to someone with zero Docker background — you're genuinely ready to talk about Docker in a job interview.
