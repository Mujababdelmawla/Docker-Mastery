# 🐳 Docker CLI Cheat Sheet

## Images

| Command | Description |
|---|---|
| `docker pull <image>` | Download an image from a registry |
| `docker images` | List all local images |
| `docker build -t <name> .` | Build an image from a Dockerfile in the current directory |
| `docker rmi <image>` | Remove a local image |
| `docker tag <image> <user>/<name>:<tag>` | Tag an image for pushing to a registry |
| `docker push <user>/<name>:<tag>` | Upload an image to a registry |
| `docker history <image>` | Show the layers that make up an image |

## Containers

| Command | Description |
|---|---|
| `docker run <image>` | Create and start a container |
| `docker run -d <image>` | Run in detached (background) mode |
| `docker run -it <image> bash` | Run interactively with a terminal attached |
| `docker run --name <name> <image>` | Give the container a friendly name |
| `docker run -p <host>:<container> <image>` | Map a host port to a container port |
| `docker run -v <volume>:<path> <image>` | Attach a named volume |
| `docker run -v <host_path>:<container_path> <image>` | Bind mount a host folder |
| `docker run --network <net> <image>` | Attach to a specific network |
| `docker ps` | List running containers |
| `docker ps -a` | List all containers (running + stopped) |
| `docker stop <name>` | Gracefully stop a container |
| `docker start <name>` | Start a stopped container |
| `docker restart <name>` | Restart a container |
| `docker rm <name>` | Remove a stopped container |
| `docker rm -f <name>` | Force-remove a running container |
| `docker exec -it <name> bash` | Open a shell inside a running container |
| `docker logs <name>` | View a container's logs/output |
| `docker logs -f <name>` | Follow (stream) a container's logs |
| `docker inspect <name>` | Show detailed JSON config of a container |
| `docker stats` | Live resource usage (CPU/memory) of running containers |

## Volumes

| Command | Description |
|---|---|
| `docker volume create <name>` | Create a named volume |
| `docker volume ls` | List all volumes |
| `docker volume inspect <name>` | Show details about a volume |
| `docker volume rm <name>` | Remove a volume |
| `docker volume prune` | Remove all unused volumes |

## Networks

| Command | Description |
|---|---|
| `docker network create <name>` | Create a custom bridge network |
| `docker network ls` | List all networks |
| `docker network inspect <name>` | Show details about a network (connected containers, subnet) |
| `docker network rm <name>` | Remove a network |
| `docker run --network host <image>` | Use host networking |
| `docker run --network none <image>` | Disable networking entirely |

## Docker Compose

| Command | Description |
|---|---|
| `docker-compose up` | Build/start all services defined in `docker-compose.yml` |
| `docker-compose up -d` | Start in detached mode |
| `docker-compose up --scale <service>=<n>` | Run `n` instances of a service |
| `docker-compose down` | Stop and remove containers + networks |
| `docker-compose down --volumes` | Also remove volumes (deletes persisted data) |
| `docker-compose ps` | List containers in the current Compose project |
| `docker-compose logs -f` | Follow logs for all services |
| `docker-compose build` | Rebuild images without starting containers |
| `docker-compose exec <service> bash` | Shell into a running Compose service |

## Cleanup

| Command | Description |
|---|---|
| `docker system df` | Show disk usage by images/containers/volumes |
| `docker container prune` | Remove all stopped containers |
| `docker image prune` | Remove unused (dangling) images |
| `docker image prune -a` | Remove ALL unused images |
| `docker system prune -a --volumes` | ⚠️ Nuclear option: clean up everything unused |

## Dockerfile instruction quick reference

| Instruction | Purpose |
|---|---|
| `FROM` | Base image |
| `WORKDIR` | Set working directory inside the image |
| `COPY` | Copy files into the image |
| `ADD` | Like COPY, plus tar-extraction & remote URL support |
| `RUN` | Execute a command at **build** time |
| `ENV` | Set an environment variable in the image |
| `EXPOSE` | Document which port the container listens on (informational) |
| `CMD` | Default command at **container start** time (overridable) |
| `ENTRYPOINT` | Fixed main executable (harder to override) |
| `USER` | Set the user to run subsequent instructions / the container as |

## Port mapping format (memorize this)

```
-p <HOST_PORT>:<CONTAINER_PORT>
```
Traffic hits the **host** port first, then gets forwarded to the **container** port.
port mapping is like a rule that is going to forward the traffic from host port to the container port 

