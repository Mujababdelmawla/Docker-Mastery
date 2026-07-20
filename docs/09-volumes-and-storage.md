# 09. Docker Volumes: Persistent Data Storage

## The problem volumes solve

Containers are meant to be **disposable** — you should be able to delete one and recreate it at any time. But that creates an obvious problem: **if a container is deleted, any data written inside it is lost too.**

For things like databases, uploaded files, or logs, that's not acceptable. **Volumes** solve this by storing data **outside** the container's own writable layer, so the data survives even if the container itself is destroyed.

> Think of a volume as an **external storage locker** attached to your container. If the container itself gets torn down, the locker (and everything inside it) is still there.

## The two types of volumes

### 1. Named Volumes — managed by Docker

Docker creates and manages the storage location for you. You just refer to it by name.

```bash
docker volume create my-data
docker run -v my-data:/user/mujab --name ps my-image
```

This creates a container named `ps` with a volume called `my-data` mounted at `/user/mujab` inside it. Any data written there is stored in the volume — if the container is deleted, the data in `my-data` survives, and a new container can mount the same volume to pick up right where the old one left off.

- **Portability:** High — Docker manages the storage location, so it's consistent regardless of host filesystem layout.
- **Best for:** databases, shared application data.

### 2. Bind Mounts — you manage the host path

A bind mount links a **specific folder on your host machine** directly into the container, so any change on either side is instantly reflected on the other.

```bash
docker run -v C:/Users/mujab/project:/app my-image
```

This binds your project folder on the host to `/app` inside the container. Live-editing a file in your project folder on your laptop will immediately show up inside the running container — extremely useful during **development**, where you want code changes to reflect instantly without rebuilding the image.

- **Portability:** Low — tied to a specific path on a specific machine.
- **Best for:** local development, live code editing.

## Comparison table

| Feature | Named Volume | Bind Mount |
|---|---|---|
| **Location** | Managed by Docker | A specific host directory you choose |
| **Portability** | High | Low |
| **Typical use case** | Databases, shared/persistent app data | Live code editing during development |
| **Managed by** | Docker | You (the host) |

## Sharing a volume between multiple containers

Because a named volume is independent of any one container, **multiple containers can mount the same volume** and read/write shared data:

```bash
# 1. Create the shared volume
docker volume create shared-data

# 2. Run a "writer" container that mounts it and writes a file
docker run -v shared-data:/data --name writer my-image

# 3. Run a "reader" container that mounts the SAME volume and reads that file
docker run -v shared-data:/data --name reader my-image
```

This pattern is common for things like a log-shipping sidecar container that reads logs written by your main application container.

## Real example (from the hands-on labs)

**`app.py`**
```python
f = open("/data/log.txt", "a")
f.write("Container started!\n")
f.close()
```

**`Dockerfile`**
```dockerfile
FROM python:3.9
COPY app.py /app/app.py
CMD ["python", "/app/app.py"]
```

Run it with a named volume attached:
```bash
docker volume create log_data
docker run -v log_data:/data my-log-app
```

Format to remember: `-v <volume_name>:<container_directory>`

Every time you run a new container from this image with the same volume attached, `log.txt` keeps growing — proving the data persisted **outside** any single container's lifetime.

**Try it yourself:** [`examples/07-volumes`](../examples/07-volumes/)

**Next:** [10. Docker Compose →](10-docker-compose.md)
