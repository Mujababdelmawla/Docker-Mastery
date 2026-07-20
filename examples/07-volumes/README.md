# Example 07 — Persisting Data with Named Volumes

Every time this container starts, it appends a line to `/data/log.txt`. Without a volume, that file would be wiped out every time you remove and recreate the container. With a named volume attached, the log survives.

## Build the image

```bash
docker build -t log-app .
```

## Create a named volume

```bash
docker volume create log_data
```

## Run the container with the volume attached

```bash
docker run -v log_data:/data log-app
```

Format to remember: **`-v <volume_name>:<container_directory>`**

## Prove the data persists

```bash
# Run it a few times in a row
docker run -v log_data:/data log-app
docker run -v log_data:/data log-app
docker run -v log_data:/data log-app

# Now peek inside the volume using a throwaway container
docker run --rm -v log_data:/data alpine cat /data/log.txt
```

You should see **multiple** "Container started!" lines — proof that each new, separate container still wrote into the *same* persistent volume, even though each container itself was created fresh and later discarded.

## Compare: what happens WITHOUT a volume

```bash
docker run log-app          # no -v flag at all
docker run --rm log-app cat /data/log.txt   # this will only ever show ONE line, then vanish once the container exits
```

Without the volume flag, `/data` lives only inside that one container's own temporary writable layer — gone the moment the container is removed.

## Bonus: bind mount version (for live development)

```bash
docker run -v "$(pwd)":/app log-app
```
This binds your **current host folder** directly into the container at `/app` — useful when you want live file edits on your host to be instantly visible inside the container, without rebuilding the image.

📖 Related reading: [docs/09-volumes-and-storage.md](../../docs/09-volumes-and-storage.md)
