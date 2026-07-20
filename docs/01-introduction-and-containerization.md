# 01. Introduction & Containerization

## The problem, before Docker existed

Imagine you're a developer. You build an app on your laptop, and it runs perfectly. You send it to a teammate — and it crashes on their machine. You deploy it to a server — and it crashes there too.

Why? Because your laptop has a specific OS version, specific library versions, specific configuration files, specific environment variables... and the other machines don't have the exact same setup.

This is the famous **"works on my machine"** problem. Before Docker, developers had two painful options:

1. Manually document and install every dependency on every machine (slow, error-prone).
2. Use a full Virtual Machine per app (safe, but heavy — GBs in size, minutes to boot).

**Docker was created to solve this problem properly** — by packaging an app together with everything it needs to run, into one lightweight, portable unit.

---

## What is Docker?

> **Docker** is an open-source platform that packages applications and all their dependencies into lightweight, portable units called **containers**, and automates building, shipping, and running them.

Two everyday analogies that make this click:

- **Shipping containers**: Before standardized shipping containers existed, cargo ships had to be loaded by hand with irregularly-shaped goods. Once every port and every ship agreed on one standard *container* shape, goods could move seamlessly from truck → ship → train, anywhere in the world, without repacking. Docker does the same thing for software: package your app once, run it *anywhere* Docker is installed.
- **A shipping container with your app's exact "packing list" inside**: code, runtime, system tools, libraries, settings — all sealed together.

## What is Containerization?

> **Containerization** is a method of running applications in isolated environments called **containers**, which share the host machine's OS kernel but remain lightweight and efficient — instead of each app needing its own full operating system (like a VM does).

In simple words: when developers build an app, they need to guarantee it behaves identically no matter which machine or environment runs it. Before containerization, guaranteeing that across different operating systems was genuinely difficult. Containerization solves this by packaging the app + its dependencies into an **isolated, consistent unit** that behaves the same everywhere.

---

## Why Docker became so popular in DevOps

| Benefit | What it actually means |
|---|---|
| **Consistency** | The "works on my machine" problem is eliminated — dev, test, and production all run the *exact same* container image. |
| **Efficiency** | Containers start in milliseconds and use far fewer resources than a VM, because they don't boot a whole OS. |
| **Portability** | Any machine with Docker installed can run your container — laptop, teammate's PC, AWS server, doesn't matter. |
| **Isolation** | If one container's app crashes or misbehaves, it does **not** bring down other containers on the same host. |

These four points are the most commonly asked "why is Docker useful" interview answer — know them cold.

---

## Key takeaway

Docker didn't invent isolation (Linux has had process isolation features for years) — what Docker did was make packaging, distributing, and running isolated environments **incredibly easy and standardized**, through images, a simple CLI, and a shared registry (Docker Hub). That combination is why it exploded in popularity across the DevOps world.

**Next:** [02. Containers vs Virtual Machines →](02-containers-vs-vms.md)
