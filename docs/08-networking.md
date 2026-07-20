# 08. Docker Networking & Container Communication

![Networking modes](../diagrams/networking-modes.svg)

## Why networking matters

By default, Docker containers run in **isolation** from each other. But real-world apps are rarely just one container — a typical app might have a **frontend**, a **backend/API**, and a **database**, each in its own container, and they **need to talk to each other**. Docker networking is what makes that communication possible, in a controlled way.

## Port mapping (host ↔ container)

**Port mapping** links a port on your host machine to a port inside a container, so things *outside* Docker (like your browser) can reach a service running *inside* a container.

```bash
docker run -p <host_port>:<container_port> image_name
```

- `host_port` — the port on your machine
- `container_port` — the port the app is listening on **inside** the container

```bash
docker run -p 8000:8000 my-app
```

> Think of it as a **delivery instruction**: "forward anything arriving at host port 8000 to container port 8000."

## The three network modes

### 1. Bridge (the default)

Docker creates a private virtual network (a "virtual switch") on the host. Containers on the **same** user-defined bridge network can talk to each other **by container name** — Docker gives you automatic internal DNS.

```bash
docker network create my-bridge
docker run -d --network my-bridge --name web nginx
```

- Port mapping (`-p`) **is** needed here, but only for **external** access — containers on the same bridge can already reach each other internally without any mapping.
- **Best for:** almost all multi-container applications.

### 2. Host

The container shares the **host machine's own network stack directly** — same IP, same ports, no separation.

```bash
docker run --network host nginx
```

- **No port mapping needed** — the app listens directly on the host's network interfaces.
- **Limitation:** you cannot run two containers on the host network using the same port (there's no isolation to prevent the collision).
- **Best for:** performance-sensitive tools like monitoring agents that need direct host-level network visibility.

### 3. None

Total isolation — the container gets **no external network access at all**, not even the ability to ping another container.

```bash
docker run --network none alpine
```

- **Best for:** security testing / sandboxing where you deliberately want zero network exposure.

## Comparison table

| Mode | Port mapping needed? | Containers can talk to each other? | Typical use case |
|---|---|---|---|
| **Bridge** (default) | Yes, for outside access only | Yes, by container name | Multi-container apps |
| **Host** | No | N/A (shares host directly) | Monitoring agents, high-performance needs |
| **None** | Meaningless (no access at all) | No | Security testing, total isolation |

## Hands-on: proving two containers can talk to each other

```bash
# 1. Create a custom bridge network
docker network create my-net

# 2. Run two containers on that same network
docker run -d --network my-net --name web nginx
docker run -it --network my-net alpine sh

# 3. From inside the alpine shell, test communication using the container NAME
ping web
```

If the `ping` succeeds, you've just proven that Docker's internal DNS resolves the container name `web` to its internal IP — this is the mechanism that lets a "backend" container talk to a "database" container just by using its service name, which is exactly what Docker Compose relies on under the hood.

**Why this matters for real apps:** if you have three containers — one frontend, one backend/API, one database — they absolutely need to communicate with each other. Putting them on the same custom bridge network (or letting Docker Compose do it automatically) is what makes that possible.

**Try it yourself:** [`examples/08-networking`](../examples/08-networking/)

**Next:** [09. Volumes & Persistent Storage →](09-volumes-and-storage.md)
