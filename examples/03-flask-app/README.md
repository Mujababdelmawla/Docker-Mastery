# Example 03 — Flask App (properly Dockerized)

A real, tiny web app, containerized following best practices: dependency layer caching + a `.dockerignore`.

## Files

- `app.py` — a Flask web server with one route
- `requirements.txt` — Python dependencies (just `flask`)
- `Dockerfile` — installs dependencies **before** copying app code, for better build caching
- `.dockerignore` — keeps junk files out of the image

## Run it

```bash
docker build -t flask-demo .
docker run -p 5000:5000 flask-demo
```

Now open your browser (or `curl`) at:
```
http://localhost:5000
```

You should see:
```
Hello from Docker!
```

## Why `host='0.0.0.0'` matters

Notice `app.run(host='0.0.0.0', port=5000)` in `app.py`. If this were `host='127.0.0.1'` (the default), the Flask server would only accept connections from *inside* the container itself — your host machine's browser would never be able to reach it, even with correct port mapping. Binding to `0.0.0.0` tells Flask to accept connections from any network interface, which is what lets the port-mapped traffic from your host actually reach it.

## Why the Dockerfile copies `requirements.txt` before the rest of the code

This ordering means Docker's layer cache only re-runs `pip install` when `requirements.txt` itself changes — not every time you edit `app.py`. Try it:

```bash
# First build (installs Flask, slower)
docker build -t flask-demo .

# Edit app.py (change the returned string), then rebuild
docker build -t flask-demo .
# Notice the pip install step says "CACHED" — much faster!
```

## Push to Docker Hub

```bash
docker login
docker tag flask-demo <your-dockerhub-username>/flask-demo:v1
docker push <your-dockerhub-username>/flask-demo:v1
```

📖 Related reading: [docs/06-best-practices-and-multistage.md](../../docs/06-best-practices-and-multistage.md), [docs/07-docker-hub-and-registries.md](../../docs/07-docker-hub-and-registries.md)
