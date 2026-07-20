# Example 05 — Containerizing a Django Web App (EC2-style)

This example documents the exact workflow (and the exact problem faced!) from containerizing and deploying a Django app on an AWS EC2 instance — useful because it's a genuinely common real-world scenario.

## The workflow

```bash
# From inside  Django project folder, with a Dockerfile already present:
docker build .              # builds the image
docker run -p 8000:8000 -d <image_ID>    # runs it, mapped to port 8000
```

Then access the running app at:
```
http://<EC2-public-IPv4>:8000/
```


```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
```

> Notice `0.0.0.0:8000`, not `127.0.0.1:8000` — same lesson as the Flask example. Django's dev server needs to bind to all interfaces so traffic coming through Docker's port mapping can actually reach it.

## The problem that was actually hit — and the fix

**Symptom:** the container ran fine, `docker ps` showed it healthy, port mapping was correctly set with `-p 8000:8000` — but the app still wasn't reachable from a browser.

**Root cause:** on cloud VMs like EC2, Docker's own port mapping is only half the story. The **cloud provider's firewall** (an EC2 Security Group) was still blocking external traffic on port 8000.

**Fix:** add an inbound rule to the EC2 security group:
- **Type:** Custom TCP
- **Port range:** 8000
- **Source:** Anywhere (0.0.0.0/0) — or restrict to your IP for better security

Once that inbound rule was added, the app became reachable at `http://<EC2-public-IPv4>:8000/`.

## The general lesson

When something is "not reachable" on a cloud server, check **all three layers**, in order:
1. **Inside Docker** — is the app bound to `0.0.0.0`? Is `-p host:container` correct?
2. **Inside the OS** — is any host-level firewall (e.g. `ufw`) blocking the port?
3. **Outside the OS** — is the cloud provider's network firewall (Security Group / Network ACL) allowing inbound traffic on that port?

📖 Related reading: [docs/12-real-world-challenges.md](../../docs/12-real-world-challenges.md)
