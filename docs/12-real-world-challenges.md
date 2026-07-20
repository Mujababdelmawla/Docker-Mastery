# 12. Real-World Challenges & Troubleshooting

These are the kinds of problems you'll actually hit once you move from "toy examples" to real projects — including one directly encountered during the hands-on labs.

## Challenge 1: "My app runs locally in the container, but I can't reach it in the browser"

**Real example from the labs:** while containerizing a Django app on an EC2 instance, the app ran fine inside the container, but wasn't reachable from a browser.

**Root causes to check, in order:**

1. **Port mapping.** Did you actually map the container's port to a host port?
   ```bash
   docker run -p 8000:8000 -d <image_id>
   ```
   Remember the format is `-p <host_port>:<container_port>` — mixing these up is a very common mistake.

2. **App binding address.** Make sure the app inside the container listens on `0.0.0.0`, not `127.0.0.1`/`localhost`. If a Flask/Django app only binds to `localhost`, it will refuse connections from *outside* the container, even with correct port mapping — because from the app's point of view, "outside" traffic isn't "local" anymore.
   ```python
   app.run(host='0.0.0.0', port=5000)
   ```

3. **Firewall / security group rules.** If you're on a cloud VM (like EC2), the OS-level port mapping can be perfect, but the **cloud provider's firewall** (Security Group) might still be blocking the port from the outside world. You need an inbound rule like:
   - Type: Custom TCP
   - Port: 8000 (or whichever port you mapped)
   - Source: Anywhere (or restricted, for production)

4. **Accessing the right address.** From outside the VM, you access it via the VM's public IP, not `localhost`:
   ```
   http://<EC2-public-IPv4>:8000/
   ```

## Challenge 2: A container keeps exiting immediately

If `docker ps` shows nothing but `docker ps -a` shows your container as `Exited`, the container's main process finished (or crashed) right after starting.

- Check what actually happened: `docker logs <container_name>`
- If you're testing with a base image like `ubuntu` that has no long-running process by default, give it one to keep it alive:
  ```bash
  docker run -d --name ubuntu1 ubuntu sleep 3600
  ```

## Challenge 3: Trying to remove a container that's still running

```
Error response from daemon: You cannot remove a running container
```

**Fix:** stop it first, or force it:
```bash
docker stop web1 && docker rm web1
# or
docker rm -f web1
```

## Challenge 4: Two containers can't talk to each other

- Are they on the **same** Docker network? Containers on different (or default, unspecified) networks generally cannot resolve each other by name.
- Fix: put them on the same custom bridge network (see [doc 08](08-networking.md)), or better, define them as services in the same `docker-compose.yml` — Compose handles this automatically.

## Challenge 5: Data disappears after a container restart/removal

- This means you're relying on the container's own writable layer for storage, which is wiped when the container is removed.
- Fix: mount a **named volume** or **bind mount** at the path where your app writes data (see [doc 09](09-volumes-and-storage.md)).

## Challenge 6: Docker images are unexpectedly huge

- Check whether you're copying unnecessary files into the build context — add a `.dockerignore`.
- Check whether build tools/dev dependencies are ending up in your final image — switch to a [multi-stage build](06-best-practices-and-multistage.md).
- Check your base image — `ubuntu` and full `python` images are much larger than `alpine`/`slim` variants.

## Challenge 7: Rebuilding is painfully slow every time

- Check your Dockerfile instruction **order** — make sure files that change often (like your source code) are copied **after** the dependency-install step, so Docker's layer cache can skip re-installing dependencies when only your code changed (see [doc 06](06-best-practices-and-multistage.md)).

## Challenge 8: Environment-specific config leaking into the image

- Never hardcode things like database passwords or API URLs directly into a Dockerfile or image.
- Use environment variables + a `.env` file with Docker Compose (see [doc 10](10-docker-compose.md)) so the same image can run correctly across dev, staging, and production, with only the configuration changing.

## A general debugging workflow to internalize

```
1. docker ps -a           → is the container even running / did it exit?
2. docker logs <name>      → what did the app actually print / error with?
3. docker exec -it <name> sh   → get inside and poke around live
4. docker inspect <name>   → check its network, mounts, env vars, config
5. docker network ls / docker network inspect <net>   → verify connectivity setup
```

**Next:** [13. Interview / Self-Test Questions →](13-interview-questions.md)
