# 06. Best Practices & Multi-Stage Builds

## 1. Use lightweight base images

```dockerfile
FROM node:18-alpine     # instead of FROM node:18
```

- **`slim` images** (e.g. `python:3.10-slim`, `ubuntu:slim`) — a reduced version of the full image, with non-essential files stripped out to shrink size.
- **`alpine` images** — built on Alpine Linux, a minimal, security-focused distro. Use these when image size, security, and speed are top priorities. (Trade-off: Alpine uses `musl` instead of `glibc`, which occasionally causes compatibility quirks with certain compiled packages — worth knowing if something behaves oddly on alpine that worked on `slim`.)

## 2. Minimize layers by combining commands

A Docker image is literally **layers stacked on top of each other**. Every `RUN`, `COPY`, or `ADD` instruction creates a new layer.

```dockerfile
# ❌ Three separate layers, larger image
RUN apt-get update
RUN apt-get install -y curl
RUN apt-get install -y git

# ✅ One combined layer, smaller image
RUN apt-get update && apt-get install -y curl git
```

Fewer layers = smaller image size + faster builds.

## 3. Leverage layer caching for faster builds

A **cache** is temporary storage used to save data that can be reused quickly. When Docker builds an image, if it reaches an instruction that **hasn't changed** since the last build, it reuses the previously-built result for that layer instead of redoing the work — this is called the **Docker layer cache**.

This is *why* the order of instructions in a Dockerfile matters:

```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .          # <- copy dependency file FIRST
RUN pip install -r requirements.txt   # <- this layer only reruns if requirements.txt changes
COPY . .                          # <- your actual app code, which changes constantly
CMD ["python", "app.py"]
```

If you flip this and `COPY . .` before installing dependencies, **every single code change** would force `pip install` to rerun from scratch, since Docker invalidates a layer (and everything after it) the moment anything in it changes.

## 4. Use `.dockerignore` to exclude unnecessary files

By default, Docker copies **everything** in your build context — including things you never want inside an image, like `.git`, log files, or local secrets.

**`.dockerignore`** example:
```
__pycache__/
*.log
.git
.env
node_modules
```

**Why this matters:**
- Avoids leaking sensitive data (credential files, `.env` secrets) into your image.
- Avoids bloating the build context, which speeds up builds.

## 5. Use multi-stage builds for minimal final images

![Multi-stage build](../diagrams/multi-stage-build.svg)

### The problem

If you build and run your app in one single stage, all your **build tools** (compilers, dev dependencies, source files) end up baked into your **final** image too — even though the running app doesn't need them anymore. This means bigger images, slower deploys, and a larger attack surface.

### The solution: multiple `FROM` stages in one Dockerfile

```dockerfile
# Stage 1: Build stage
FROM python:3.11-slim AS builder
RUN apt-get update && apt-get install -y python3
WORKDIR /app
COPY . .

# Stage 2: Runtime stage
FROM python:3.11-alpine
WORKDIR /app
COPY --from=builder /app /app
CMD ["python3", "app.py"]
```

What's happening here:
1. **Stage 1 ("builder")** has all the heavy tools needed to prepare the app.
2. **Stage 2** starts completely fresh, from a minimal base image, and uses `COPY --from=builder` to pull across **only the finished files it needs** — none of the build tools come along.
3. The final image that actually gets shipped and run is Stage 2 — small, clean, and fast.

> You can have **as many stages as you need** — the number of stages in a multi-stage build is not limited to two.

### Why this matters in practice

From direct hands-on comparison (building the same app with and without multi-stage), the size difference is dramatic — multi-stage builds routinely produce images that are several times smaller. Smaller images mean:
- Faster `docker push` / `docker pull`
- Faster container startup
- Less disk usage across your fleet of servers
- A smaller attack surface (fewer tools an attacker could exploit if they got inside)

**Try it yourself:** [`examples/04-multi-stage-build`](../examples/04-multi-stage-build/) — build both versions and compare `docker images` sizes side by side.

**Next:** [07. Docker Hub & Registries →](07-docker-hub-and-registries.md)
