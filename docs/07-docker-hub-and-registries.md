# 07. Docker Hub & Registries

## What is a registry?

A **registry** stores and distributes Docker images — it's the "GitHub for images." **Docker Hub** is the default public registry, but private registries also exist (AWS ECR, GitHub Container Registry, self-hosted registries via the `registry` image).

## The push/pull workflow

```
1. docker login          → authenticate with your registry credentials
2. docker build -t ...    → build your image locally
3. docker tag ...         → label it in the registry's required format
4. docker push ...        → upload it to the registry
5. docker pull ...        → download it (on any other machine)
6. docker run ...         → run the container from the pulled image
```

## Step-by-step, with real commands

### 1. Login
```bash
docker login
# It will prompt for your Docker Hub username and password
```

> 🔒 **Security tip:** never write your real Docker Hub password in plain-text notes or commit it anywhere. Use a **Docker Hub Access Token** instead (generate one from Docker Hub account settings), and keep it out of anything you share or commit to git.

### 2. Build your image locally
```bash
docker build -t myapp .
```
This creates a local image named `myapp`.

### 3. Tag it for your registry
```bash
docker tag myapp <your-dockerhub-username>/myapp:v1
```
Docker Hub **requires** this `<username>/<image>:<tag>` naming format before it will accept a push.

### 4. Push it
```bash
docker push <your-dockerhub-username>/myapp:v1
```

### 5. Verify
Visit `https://hub.docker.com/repositories` — your image should now be listed there.

### 6. Pull it elsewhere (proving portability)
```bash
docker pull <your-dockerhub-username>/myapp:v1
docker run -p 5000:5000 <your-dockerhub-username>/myapp:v1
```

That final step is the whole point: **the same image now runs identically on any machine**, proving Docker's portability promise in practice.

## Full real-world command sequence (from the practical labs)

```bash
docker login -u <your-dockerhub-username>
# password prompt...

docker build -t <username>/myimage:latest .
docker run -it <username>/myimage
docker push <username>/myimage
```

**In plain words:** you create an application you want to run in a container. You use a Dockerfile to build an image (the blueprint). `docker run` creates a container — a live, executable instance of that image. Finally, `docker push` uploads your image to your Docker Hub registry account so it can be pulled and run anywhere.

## Image naming and tags

```
<registry>/<username>/<repository>:<tag>
```

- If you omit the registry, Docker Hub is assumed.
- If you omit the tag, `:latest` is assumed — but relying on `:latest` in real projects is a bad habit (see below).

> ⚠️ **Best practice:** avoid depending on `:latest` in production. Use explicit version tags (`myapp:1.2.0`) so deployments are reproducible and you always know exactly which image version is running.

**Try it yourself:** [`examples/03-flask-app`](../examples/03-flask-app/) (build → tag → push → pull, end to end)

**Next:** [08. Docker Networking →](08-networking.md)
