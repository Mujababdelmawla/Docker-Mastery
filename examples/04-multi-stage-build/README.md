# Example 04 — Multi-Stage Build vs Normal Build (Size Comparison)

The exact same tiny app (`app.py`), built two different ways, so you can see the size difference with your own eyes.

## Build both versions

```bash
# Without multi-stage (bloated)
docker build -t app-without-multistage ./without-multistage

# With multi-stage (lean)
docker build -t app-with-multistage ./with-multistage
```

## Compare the sizes

```bash
docker images | grep app-
```

You should see something like:

```
app-without-multistage   latest   ...   ~140MB+
app-with-multistage       latest   ...   ~25-50MB
```

(Exact numbers vary by Docker version and base image updates, but the **with-multistage** image will consistently be noticeably smaller.)

## Run either one

```bash
docker run app-with-multistage
# Hello from docker multi-stage build
```

## What's actually different

| | `without-multistage/Dockerfile` | `with-multistage/Dockerfile` |
|---|---|---|
| Base image | `ubuntu:latest` (full OS) | `python:3.11-alpine` (minimal) for the final stage |
| Build tools present in final image? | Yes — `apt`, package lists, etc. all remain | No — Stage 1's tools are discarded; only the finished files are copied across |
| Number of stages | 1 | 2 (`builder` → runtime) |

The key line to notice in the multi-stage version:
```dockerfile
COPY --from=builder /app /app
```
This copies **only** the finished `/app` folder from the `builder` stage into the fresh, minimal runtime stage — none of the tools used to prepare it come along for the ride.

📖 Related reading: [docs/06-best-practices-and-multistage.md](../../docs/06-best-practices-and-multistage.md)
