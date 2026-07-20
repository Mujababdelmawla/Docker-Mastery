# Example 01 — Hello World

Your very first Docker container. No Dockerfile needed yet — this just proves Docker is installed and working.

## Run it

```bash
docker run hello-world
```

## What you should see

Docker will:
1. Look for the `hello-world` image locally
2. Not find it (first time), so it **pulls** it from Docker Hub
3. Creates and runs a container from it
4. The container prints a friendly confirmation message, then exits

## Try these next

```bash
docker ps -a          # see the container, now in "Exited" state
docker images          # see the hello-world image now stored locally
docker run -it ubuntu bash   # get an interactive shell inside a fresh Ubuntu container
```

Inside the Ubuntu shell, try:
```bash
ls /
cat /etc/os-release
exit
```

This proves the container really is a separate, isolated filesystem and OS environment from your host machine.
