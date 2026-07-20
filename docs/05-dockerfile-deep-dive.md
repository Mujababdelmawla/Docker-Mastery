# 05. Dockerfile Deep Dive

## What is a Dockerfile?

> A **Dockerfile** is a plain-text script containing a series of instructions that tell Docker exactly how to build a custom image, step by step.

Instead of manually installing things inside a container every time, you write the steps once in a Dockerfile, and Docker replays them automatically to produce a reusable image.

## Anatomy of a Dockerfile

```dockerfile
# Base image
FROM python:3.10-slim

# Set working directory
WORKDIR /app

# Copy only dependency file first (see best-practices doc for why)
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the app
COPY . .

# Default command when the container starts
CMD ["python", "app.py"]
```

## Instruction-by-instruction breakdown

| Instruction | Purpose |
|---|---|
| `FROM` | The **base image** everything else builds on top of (e.g. `python:3.10-slim`, `ubuntu:latest`, `node:18-alpine`) |
| `WORKDIR` | Sets the working directory **inside the image** — like doing `cd /app` before every following instruction |
| `COPY` | Copies files from your machine (the "build context") into the image |
| `RUN` | Executes a command **during the image build** (e.g. installing packages) — its result gets baked into a layer |
| `CMD` | The **default command** that runs when a container starts from this image |
| `ENTRYPOINT` | Similar to `CMD`, but designed to be **harder to override** — see the comparison below |

## `RUN` vs `CMD` — the #1 beginner confusion

- `RUN` executes **during the build** — it changes the image itself (e.g. installing a package). It runs once, when you `docker build`.
- `CMD` executes **when the container starts** — it's the default process the container runs. It does not run during build.

```dockerfile
RUN apt-get update && apt-get install -y python3   # happens at BUILD time
CMD ["python3", "app.py"]                            # happens at CONTAINER START time
```

## `CMD` vs `ENTRYPOINT` — the second most common confusion

This trips up almost everyone at first, so here's the clean way to remember it:

| | `CMD` | `ENTRYPOINT` |
|---|---|---|
| **Purpose** | The default *starting command* | The fixed, main *executable* of the container |
| **Overridable?** | Yes — easily overridden by anything you pass after `docker run <image>` | No (by default) — it always runs; extra CLI args just get appended as arguments to it |
| **Best used for** | Apps/commands you expect people to want to swap out | Containers built to behave like a single dedicated command-line tool |

Example — combining both (a very common real-world pattern):

```dockerfile
ENTRYPOINT ["python3"]
CMD ["app.py"]
```

Here, `python3` is fixed as the entrypoint, but `app.py` is just the *default argument* — meaning:

```bash
docker run my-image             # runs: python3 app.py
docker run my-image other.py    # runs: python3 other.py   (CMD got overridden)
```

> **Rule of thumb:** if you want people to be able to easily swap out *what* runs, use `CMD` alone. If you want to fix *the program* but allow swapping only its *arguments*, combine `ENTRYPOINT` + `CMD` like above.

## `COPY` vs `ADD`

Both copy files into the image, but:

| | `COPY` | `ADD` |
|---|---|---|
| Copies local files | ✅ | ✅ |
| Extracts local `.tar` archives automatically | ❌ | ✅ |
| Can fetch from a remote URL | ❌ | ✅ |

**Best practice:** prefer `COPY` unless you specifically need `ADD`'s extra behavior (auto-extraction or remote URLs) — `COPY` is more predictable and explicit.

## A real, working example (from the hands-on labs)

**`app.py`**
```python
print("hello welcome to this python app")
```

**`Dockerfile`**
```dockerfile
FROM ubuntu:latest
WORKDIR /app
COPY . /app
RUN apt-get update && apt-get install -y python3 python3-pip
CMD ["python3", "app.py"]
```

Build and run it:
```bash
docker build -t my-python-app .
docker run -it my-python-app
```

**Try it yourself:** [`examples/02-python-app`](../examples/02-python-app/)

**Next:** [06. Best Practices & Multi-Stage Builds →](06-best-practices-and-multistage.md)
