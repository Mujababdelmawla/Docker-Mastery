# 🐳 Docker Mastery — From Zero to Job-Ready

A complete, beginner-friendly Docker knowledge base built from live training sessions, instructor slides, hands-on labs, and personal notes — reorganized into one structured reference you can study from, practice with, and show off on your GitHub profile.

> **Who this is for:** Beginner DevOps engineers who want the *fundamentals and the "why"* behind every command — not just a list of things to copy-paste.

---

## 🗺️ How to use this repo

1. Read the docs **in order** (`docs/01` → `docs/12`) — each one builds on the last.
2. After each doc, go do the matching hands-on example in `examples/`.
3. When you finish, test yourself with `docs/13-interview-questions.md` — no peeking until you've tried answering first.
4. Keep `cheatsheet/docker-cli-cheatsheet.md` open in a tab while you practice — it's your quick-reference.

---

## 📚 Table of Contents

| # | Topic | What you'll learn |
|---|-------|--------------------|
| 01 | [Introduction & Containerization](docs/01-introduction-and-containerization.md) | What Docker is, why it exists, what problem it solves |
| 02 | [Containers vs Virtual Machines](docs/02-containers-vs-vms.md) | The real architectural difference (with diagram) |
| 03 | [Docker Architecture](docs/03-docker-architecture.md) | Client, Daemon, Images, Containers, Registry |
| 04 | [Basic Docker CLI Commands](docs/04-cli-commands.md) | run, ps, stop, rm, exec, logs, and more |
| 05 | [Dockerfile Deep Dive](docs/05-dockerfile-deep-dive.md) | FROM, WORKDIR, COPY, RUN, CMD, ENTRYPOINT |
| 06 | [Best Practices & Multi-Stage Builds](docs/06-best-practices-and-multistage.md) | Small images, caching, `.dockerignore`, multi-stage |
| 07 | [Docker Hub & Registries](docs/07-docker-hub-and-registries.md) | login, tag, push, pull — sharing your images |
| 08 | [Docker Networking](docs/08-networking.md) | bridge, host, none — and container-to-container comms |
| 09 | [Volumes & Persistent Storage](docs/09-volumes-and-storage.md) | Named volumes vs bind mounts |
| 10 | [Docker Compose](docs/10-docker-compose.md) | Multi-container apps with one YAML file |
| 11 | [Security Basics](docs/11-security.md) | Distroless images, least privilege, secrets |
| 12 | [Real-World Challenges & Troubleshooting](docs/12-real-world-challenges.md) | Problems you *will* hit, and how to solve them |
| 13 | [Interview / Self-Test Questions](docs/13-interview-questions.md) | The 12 checklist questions, answered in full |

---

## 🖼️ Diagrams

All diagrams are plain SVG files in [`/diagrams`](diagrams/) so they render directly on GitHub:

- `docker-architecture.svg` — client/daemon/registry overview
- `vm-vs-container.svg` — side-by-side comparison
- `container-lifecycle.svg` — image → container → stop → remove
- `networking-modes.svg` — bridge vs host vs none
- `compose-workflow.svg` — one YAML file → running stack
- `multi-stage-build.svg` — bloated vs lean image build

---

## 🧪 Hands-on Examples

| Folder | What it demonstrates |
|--------|----------------------|
| [`01-hello-world`](examples/01-hello-world/) | Your very first container |
| [`02-python-app`](examples/02-python-app/) | Simple Python app → image → container (EC2-style workflow) |
| [`03-flask-app`](examples/03-flask-app/) | A real Flask web app, port-mapped and Dockerized properly |
| [`04-multi-stage-build`](examples/04-multi-stage-build/) | Same app, built with and without multi-stage — compare image size yourself |
| [`05-django-skeleton`](examples/05-django-skeleton/) | Containerizing a Django web app + EC2 security group notes |
| [`06-env-vars-compose`](examples/06-env-vars-compose/) | Passing environment variables via `.env` + Compose |
| [`07-volumes`](examples/07-volumes/) | Persisting data with named volumes across container restarts |
| [`08-networking`](examples/08-networking/) | Two containers talking to each other on a custom bridge network |
| [`09-compose-ecommerce`](examples/09-compose-ecommerce/) | A realistic multi-service app: frontend + API + Postgres + Redis |

Every example folder has its own `README.md` with **exact commands to run** and what you should see.

---

## ✅ Quick Start Checklist

- [ ] Install Docker Desktop (or Docker Engine on Linux)
- [ ] Run `docker run hello-world` to confirm it works
- [ ] Work through docs 01 → 04, running every command yourself
- [ ] Build your first custom image (`examples/02-python-app`)
- [ ] Push an image to your own Docker Hub account (`docs/07`)
- [ ] Get two containers talking to each other (`examples/08-networking`)
- [ ] Bring up a full multi-container app with one command (`examples/09-compose-ecommerce`)
- [ ] Answer all 12 questions in `docs/13-interview-questions.md` from memory

---

## 🙌 Credits

Notes compiled from live Docker training sessions (Fundamentals + Advanced), instructor practical labs, and personal hands-on practice — restructured for clarity and long-term reference.
