# 02. Containers vs. Virtual Machines

![VM vs Container](../diagrams/vm-vs-container.svg)

## The core architectural difference

- A **Virtual Machine (VM)** runs on top of a **hypervisor**, and each VM has its **own full guest operating system** — its own kernel, its own drivers, everything. That's why VMs are heavy: you're not just running one app, you're running a whole extra computer inside your computer.
- A **Container** runs on top of the **Docker Engine**, and all containers on a host **share the same host OS kernel**. A container only packages the application and its dependencies — not a whole OS. That's why containers are lightweight.

Think of it like apartment buildings vs. detached houses:
- **VMs = detached houses.** Each one has its own foundation, plumbing, and electrical system (its own OS). Very isolated, but expensive and slow to build.
- **Containers = apartments in one building.** They all share the building's foundation and utilities (the host kernel), but each apartment (container) is still separate and locked off from the others.

## Side-by-side comparison

| Feature | Virtual Machines (VMs) | Containers |
|---|---|---|
| **Boot time** | Minutes | Seconds, sometimes milliseconds |
| **Size** | GBs (includes a full OS) | MBs (shares host OS kernel) |
| **Isolation** | Strong — full separate OS | Medium — shared kernel, but still isolated processes/filesystem |
| **Performance** | Slower, due to heavy virtualization overhead | Faster and lightweight |
| **Use cases** | Legacy apps, workloads needing OS-level/hardware-level security | Microservices, CI/CD pipelines, horizontal scaling |
| **Managed by** | A **Hypervisor** (e.g. VMware, VirtualBox, Hyper-V) | The **Docker Engine** |

## Visualizing it

```
   VIRTUAL MACHINES                       CONTAINERS
 ┌───────┬───────┬───────┐          ┌─────────────────────┐
 │ Linux │ macOS │Windows│          │  Container Container │
 │  VM1  │  VM2  │  VM3  │          │      1        2   3  │
 ├───────┴───────┴───────┤          ├─────────────────────┤
 │      Hypervisor        │          │   Docker Engine      │
 ├─────────────────────────┤          ├─────────────────────┤
 │      Host OS            │          │     Host OS          │
 ├─────────────────────────┤          ├─────────────────────┤
 │      Hardware            │          │     Hardware          │
 └─────────────────────────┘          └─────────────────────┘
```

Notice: every VM carries its **own OS** on top of the hypervisor. Every container just runs directly on the **one shared host OS**, managed by Docker. That single difference explains almost every practical difference in the table above (size, speed, isolation strength).

## When would you actually still choose a VM?

Docker doesn't replace VMs entirely — they solve different problems:
- You need to run a **completely different OS kernel** (e.g., Windows workloads on a Linux host).
- You need **hardware-level / hypervisor-level isolation** for strict security or compliance reasons (e.g. multi-tenant cloud infrastructure).
- You're running **legacy applications** that were never designed to be containerized.

In modern practice, it's common to see **containers running inside VMs** — cloud providers like AWS give you a VM (EC2 instance), and then you run Docker containers on top of that VM. You get the security boundary of the VM *and* the efficiency of containers.

**Next:** [03. Docker Architecture →](03-docker-architecture.md)
