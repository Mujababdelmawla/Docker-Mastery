# Example 08 — Container-to-Container Communication via a Custom Bridge Network

Proves that two separate containers can find and talk to each other **by name**, as long as they're on the same custom Docker network.

## Step 1 — Create a custom bridge network

```bash
docker network create my-net
```

This creates a bridge network called `my-net`.

## Step 2 — Run two containers on that same network

```bash
docker run -d --network my-net --name web nginx
docker run -it --network my-net alpine sh
```

The first command runs an `nginx` container named `web` on the `my-net` bridge network. The second drops you into an interactive shell inside a fresh `alpine` container, also on `my-net`.

## Step 3 — Test communication using the container's NAME (not its IP)

From inside the `alpine` shell you just opened:

```sh
ping web
```

If you see replies, you've just confirmed:
1. The two containers **can** reach each other over the network.
2. Docker's internal DNS resolved the name `web` to the correct internal IP automatically — you never had to look up or hardcode an IP address.

Exit the shell when done:
```sh
exit
```

## Why this matters

This exact mechanism — containers reaching each other **by service name** — is what Docker Compose relies on invisibly. When a `docker-compose.yml` defines a `web` service and a `db` service on the same network, your `web` app can connect to `postgres://db:5432/...` and it just works, for the same reason `ping web` worked here.

## Compare: containers on the DEFAULT bridge (no custom network)

```bash
docker run -d --name web2 nginx
docker run -it alpine sh
ping web2
```

Depending on your Docker version, this may **not** resolve by name reliably on the plain default bridge network — which is exactly why creating a **custom** bridge network (as done above) is the recommended practice for multi-container communication, rather than relying on the default one.

## Cleanup

```bash
docker rm -f web web2
docker network rm my-net
```

📖 Related reading: [docs/08-networking.md](../../docs/08-networking.md)
