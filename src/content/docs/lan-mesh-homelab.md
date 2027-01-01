---
title: LAN Mesh & Homelab Monitor — Proxmox VE, OPNsense, TrueNAS & Wi-Fi Analyzer
description: Monitor and control Proxmox VE, OPNsense 26, TrueNAS, Home Assistant, and paired LAN Windows PCs natively from one zero-idle desktop dashboard.
---

Manage your home office PCs, homelab servers, and local network diagnostics from one native Windows desktop cockpit — with **strict opt-in privacy** and **DPAPI-encrypted** credentials.

## CoreWatch LAN Mesh (Opt-In Private-LAN Control)

**OFF by default** (zero listening sockets until enabled). Once enabled on private LAN subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10`), paired PCs communicate using **6-digit PIN pairing** (`HMAC-SHA256` + Windows DPAPI keys) with granular per-peer permissions (**Telemetry**, **Workspace**, **Alerts**):

- Live peer telemetry wall (CPU/GPU temps, RAM, disk free %, uptime, profile, RustDesk ID)
- Encrypted **Quick-Drop** file transfer, clipboard push, and private **LAN Mesh Messenger**
- Direct SHA-256-verified **`RustCoreWatch-Setup.exe` Update Push** & **Push Update to All** fleet rollout
- Remote **Wake-on-LAN**, **Lock**, graceful **Shutdown**, and host-side **Timed Shutdown** (countdown or clock time)
- 1-click remote tool launchers (**RDP**, **SSH**, **Deskflow**, **RustDesk**, **Moonlight**) and remote **UltimaDiagX** pull

![CoreWatch LAN Mesh & Homelab Fleet](/screenshots/showcase/lan-mesh.png)

## Homelab Workspaces (Proxmox VE, OPNsense, TrueNAS & Home Assistant)

- **Proxmox VE:** Monitor cluster nodes, VMs, and LXC containers with 1-click Start, Shutdown, Reboot, Stop, and dual-path Wake-on-LAN (local UDP or OPNsense WoL relay).
- **OPNsense 26.x:** Service listing & control (`POST /core/service/search` + `GET` fallback), DHCP leases (**Dnsmasq → Kea v4 → ISC**), Wake-on-LAN hosts, WireGuard tunnel status, and firmware check.
- **TrueNAS & Home Assistant:** Pool/app/share monitoring and Home Assistant token-authenticated entity controls, all with full Edit/Key/Remove CRUD and DPAPI encryption.

## Network Diagnostics, Wi-Fi Analyzer & Per-App Firewall

Pinpoint network drops with the ordered **4-Stage Connection Check** (*Adapter → Gateway → DNS → Internet*) and opt-in **Intermittent Dropout Recorder** (with redacted ISP-safe report export).

![Network Manager — 4-Stage Diagnostics & Dropout Recorder](/screenshots/showcase/network-diagnostics.png)

Inspect **2.4 / 5 / 6 GHz** channel spectrum overlap, congestion alerts, AP security modes, and live walk-around RSSI surveys natively via Win32 WLAN:

![Wi-Fi Analyzer — Native Win32 WLAN](/screenshots/showcase/wifi-analyzer.png)

Track live per-application bandwidth, remote endpoints, and executable signers — and **Block / Unblock** any app in Windows Firewall in one click:

![Live Per-App Network Traffic & Firewall Blocker](/screenshots/showcase/network-traffic-firewall.png)

---

**One dashboard for every PC and server on your LAN.** [Download RustCoreWatch](/#download) · [Explore All 34 Modules](/modules/) · [Privacy Policy](/privacy/)
