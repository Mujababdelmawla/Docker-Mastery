# 11. Docker Security Basics

Security is a favorite interview topic once you've covered fundamentals, because it shows you understand Docker beyond "just making it work." Here are the core, practical concepts to know.

## 1. Distroless / minimal images

> A **distroless image** is a very minimalistic Docker image containing **only the runtime dependencies** needed to run your app — no shell, no package manager, no extra OS tools.

Why this matters: every extra tool you leave in a production image (a shell, `curl`, `apt`, compilers) is a potential tool an attacker can use if they ever get inside your container. Removing everything non-essential **reduces the attack surface** and shrinks image size at the same time.

This is the natural conclusion of the multi-stage build pattern from [doc 06](06-best-practices-and-multistage.md) — your final runtime stage should carry as little as possible.

## 2. Principle of least privilege

- **Don't run containers as root** unless you truly need to. Most official images support running as a non-root user; you can also set one explicitly:
  ```dockerfile
  RUN adduser --disabled-password appuser
  USER appuser
  ```
- Be careful granting users membership in the `docker` group on a host — since the Docker daemon runs with root privileges, being in that group is functionally equivalent to root access on the host machine.

## 3. Never bake secrets into images

- Don't put passwords, API keys, or tokens directly in a `Dockerfile` or commit them in a `.env` file to git.
- Use **Docker secrets**, environment variables injected at runtime, or a secrets manager (AWS Secrets Manager, HashiCorp Vault, etc.) instead.
- Use a `.dockerignore` to make sure sensitive local files (like `.env`, credential files) never make it into the build context in the first place.
- When authenticating to registries, use **access tokens** instead of your real account password wherever the registry supports it.

## 4. Keep images small and dependencies current

- Smaller images (see [doc 06](06-best-practices-and-multistage.md)) mean fewer packages that could contain vulnerabilities.
- Regularly rebuild images against updated base images to pick up security patches — don't just build once and let an image go stale for months.
- Use tools like `docker scan` or third-party scanners (Trivy, Grype) to check images for known CVEs.

## 5. Network isolation as a security tool

Recall from [doc 08](08-networking.md): the `none` network mode gives a container **zero** network access — useful for sandboxing untrusted workloads. Bridge networks with careful segmentation (e.g. putting your database on a network the public-facing frontend can't reach) is a simple but effective way to limit blast radius if one container is compromised.

## Quick security checklist

- [ ] Use minimal/distroless base images in production
- [ ] Run as a non-root user inside the container
- [ ] Never commit secrets to Dockerfiles, images, or git
- [ ] Use `.dockerignore` to keep sensitive files out of the build context
- [ ] Use access tokens instead of passwords for registry auth
- [ ] Keep base images and dependencies patched/updated
- [ ] Segment networks so compromised containers can't reach everything

**Next:** [12. Real-World Challenges & Troubleshooting →](12-real-world-challenges.md)
