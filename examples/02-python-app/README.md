# Example 02 — Simple Python App → Image → Container

This mirrors the exact workflow from the practical labs: write a tiny Python app, build a custom image with a Dockerfile, and run a container from it — the same pattern you'd use on a fresh EC2 instance or any Linux server.

## Files

- `app.py` — a one-line Python script
- `Dockerfile` — builds an Ubuntu-based image with Python installed

## Run it

```bash
# Build the image
docker build -t my-python-app .

# Run a container from it
docker run -it my-python-app
```

## Expected output

```
hello welcome to this python app
```

## What's happening under the hood

1. `FROM ubuntu:latest` — start from a plain Ubuntu base image
2. `WORKDIR /app` — set `/app` as the working directory inside the image
3. `COPY . /app` — copy this folder's contents (including `app.py`) into the image
4. `RUN apt-get update && apt-get install -y python3 python3-pip` — install Python at **build** time
5. `CMD ["python3", "app.py"]` — the default command that runs when a **container** starts

## Push it to your own Docker Hub (optional but recommended)

```bash
docker login
docker tag my-python-app <your-dockerhub-username>/my-python-app:v1
docker push <your-dockerhub-username>/my-python-app:v1
```

Then, from any other machine with Docker installed:
```bash
docker pull <your-dockerhub-username>/my-python-app:v1
docker run -it <your-dockerhub-username>/my-python-app:v1
```

Same output, different machine — that's Docker's portability promise in action.

📖 Related reading: [docs/05-dockerfile-deep-dive.md](../../docs/05-dockerfile-deep-dive.md), [docs/07-docker-hub-and-registries.md](../../docs/07-docker-hub-and-registries.md)
