# 04. Basic Docker CLI Commands

![Container Lifecycle](../diagrams/container-lifecycle.svg)

Every Docker command you'll use daily fits somewhere along the lifecycle above: **build/pull an image → run a container → inspect it → stop it → remove it.** Let's walk through each stage.

## Running your first container

```bash
docker run hello-world
```

What actually happens when you run this:
1. Docker looks for the `hello-world` image **locally**.
2. If it's **not available locally**, Docker automatically **pulls** it from Docker Hub.
3. Docker then creates and runs a **container** from that image.

You can also pull an image manually, without running it yet:

```bash
docker pull ubuntu
```

This just downloads the `ubuntu` image — it does not start a container.

## Running a container interactively

```bash
docker run -it --name my-container ubuntu bash
```

- `-it` = interactive + a terminal (TTY), so you get a live shell inside the container.
- `--name my-container` = gives the container a friendly name instead of a random one.
- `bash` = the command to run inside the container (an interactive shell).

## Listing containers

```bash
docker ps        # list only RUNNING containers
docker ps -a      # list ALL containers (running + stopped)
```

## Starting and stopping containers

```bash
docker stop web1     # gracefully stops a running container
docker start web1    # starts a previously-stopped container back up
```

`docker stop` sends a polite shutdown signal first (so the app can clean up), rather than killing it instantly.

## Removing containers

```bash
docker rm web1
```

> ⚠️ **Important rule:** you **cannot remove a container that is still running.** You must `docker stop` it first, or use the force flag: `docker rm -f web1`.

## Running commands inside an *already running* container: `docker exec`

This is one of the most important distinctions beginners mix up:

| Command | What it does |
|---|---|
| `docker run` | Creates and starts a **brand-new** container from an image |
| `docker exec` | Runs a command inside a container that is **already running** |

```bash
docker exec -it my-first-container bash
```

This drops you into a live shell **inside an existing container** — extremely useful for troubleshooting: inspecting logs, checking environment variables, or diagnosing why a web server container isn't responding, all without restarting or redeploying anything.

## Managing images

```bash
docker images          # list all images stored locally
docker rmi <image>      # delete a local image
```

## Full hands-on walkthrough (from the practical labs)

This exact sequence is a great way to build muscle memory:

```bash
# 1. Run three containers in the background
docker run -d --name web1 nginx
docker run -d --name web2 nginx
docker run -d --name ubuntu1 ubuntu sleep 3600    # 'sleep 3600' keeps it alive for an hour

# 2. List running containers
docker ps

# 3. Stop and restart one of them
docker stop web2
docker start web2

# 4. Jump inside a running container
docker exec -it ubuntu1 bash
#   inside the container shell:
ls /
exit

# 5. Remove a stopped container
docker stop web1
docker rm web1
```

> **Why `sleep 3600`?** Containers stop automatically the moment their main process finishes. The `ubuntu` image's default process just exits immediately if you don't give it something to do — `sleep 3600` keeps it alive (running) for an hour so you have time to `exec` into it.

## Cheat-sheet summary table

| Command | Purpose | Example |
|---|---|---|
| `docker run` | Start a new container from an image | `docker run ubuntu echo "Hello"` |
| `docker ps` | List running containers | `docker ps` |
| `docker ps -a` | List all containers | `docker ps -a` |
| `docker stop` | Gracefully stop a running container | `docker stop web1` |
| `docker start` | Start a stopped container | `docker start web1` |
| `docker rm` | Remove a stopped container | `docker rm web1` |
| `docker exec` | Run a command inside a running container | `docker exec -it ubuntu bash` |
| `docker images` | List local images | `docker images` |
| `docker rmi` | Remove a local image | `docker rmi ubuntu` |
| `docker logs` | View a container's output/logs | `docker logs web1` |

**Try it yourself:** [`examples/01-hello-world`](../examples/01-hello-world/)

**Next:** [05. Dockerfile Deep Dive →](05-dockerfile-deep-dive.md)
