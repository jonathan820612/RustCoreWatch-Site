---
title: Privacy Policy
description: RustCoreWatch is a local-first Windows desktop application with zero analytics SDKs, zero tracking cookies, and DPAPI-encrypted optional credentials.
---

**Effective Date:** December 31, 2026  
**Publisher:** CoreWatch ([`jonathan820612/RustCoreWatch-Host-Engine`](https://github.com/jonathan820612/RustCoreWatch-Host-Engine))

## Summary

**RustCoreWatch is a local-first Windows desktop application** (and this website uses **zero tracking cookies and zero third-party analytics scripts**).

- We do **not** collect, store, sell, rent, or transmit your personal information or hardware telemetry.
- RustCoreWatch contains **no** analytics SDKs, **no** advertising trackers, **no** background crash-reporting servers, and **no** required user accounts or cloud sync.
- All system metrics, logs, configurations, and diagnostic reports remain **strictly on your device** unless you explicitly choose to export or share them.

## 1. Data Processed and Stored Locally

All persistent application data is stored locally under:

```text
%LOCALAPPDATA%\com.corewatch.rust.dashboard\
```

(And any user-selected export folder, defaulting to `%USERPROFILE%\Documents\CoreWatch Exports\`.)

This includes:

- **Application Preferences (`settings.json`)**: Layout, theme, wallpaper, Micro-HUD configuration, polling profile, privacy preferences, and dismissed UltimaDiagX event keys.
- **Local Telemetry History (`historian`)**: Stores hardware readings locally for trend charts with configurable **1, 7, or 30-day** retention. You can disable recording or clear history anytime in **Settings → Privacy**.
- **User-Configured Module Data**: Rules, presets, and local snapshots (Smart Alerts, Profiles & Scenes, Thermal Lab curves/baselines, RGB Studio presets, System Snapshots, `windows_system_backups.json`, `phone_contacts.json`, Camera Control presets, Backup Sync jobs, File Organizer rules, Homelab targets, LAN Mesh staged updates in `lan-updates\`, and local plugins).
- **Encrypted Credentials**: Optional API tokens and peer keys (Jira, Proxmox, OPNsense, TrueNAS, Home Assistant, OBS Studio, optional Steam Web API key, and LAN Mesh paired peer keys) are encrypted at rest with **Windows Data Protection API (DPAPI)** (`CryptProtectData`), bound to your local Windows user account.
- **Local Exports & Redaction**: Exports are written to disk only when you explicitly request them. UltimaDiagX supports a **Redacted Report Export** masking hostname, `\Users\<username>` paths, and non-loopback IPv4 addresses.

## 2. Outbound Network Connections

RustCoreWatch does **not** phone home to any developer-operated server. Every outbound connection is user-initiated or toggleable in **Settings → Privacy**:

| Feature | Destination(s) | Default State | Purpose & Data Sent |
| --- | --- | --- | --- |
| **App Update Check** | `api.github.com/repos/jonathan820612/RustCoreWatch-Host-Engine/releases` | Enabled *(toggleable)* | Checks public GitHub Releases; downloads occur only when initiated and are verified by SHA-256. |
| **Public IPv4 Lookup** | `api.ipify.org`, `ipv4.icanhazip.com`, `1.1.1.1/cdn-cgi/trace` | **Disabled by default** | Runs only if enabled in **Settings → Privacy** or triggered manually. |
| **Connection Speed & Latency Test** | `1.1.1.1` (ICMP) & `speed.cloudflare.com` (HTTPS) | Manual only | Measures latency, jitter, packet loss, and throughput when you click run. |
| **App Center & Update Center** | Windows Package Manager (`winget`) & GitHub PowerShell releases | Manual only | Checks or installs packages only when you trigger a scan or update. |
| **GitHub Manager** | `api.github.com` / configured Git remotes | Manual only | Fetches release info or runs Git actions for repos you open. |
| **Homelab & Fleet Monitor** | User-configured hosts (`corewatch-agent`, Proxmox, OPNsense, TrueNAS, Home Assistant, OBS Studio, studio lights) | Manual / opt-in | Polls or controls only the hosts and APIs you explicitly add using DPAPI-encrypted credentials. |
| **CoreWatch LAN Mesh** | Private LAN only (`UDP 9178` / `TCP 9179`) | **Disabled by default** | Opt-in discovery, 6-digit PIN pairing with DPAPI-pinned keys, and encrypted telemetry/chat/Quick-Drop/update transfers strictly on your private LAN. |
| **Steam Profile & Game Library** | `api.steampowered.com` & Steam CDN | Manual / opt-in | Used only if you provide a Steam Web API key. Epic, GOG, EA, and Ubisoft detection reads local manifests only. |
| **Phone Link (ADB & `scrcpy`)** | Local USB or user-initiated LAN Wireless ADB | Manual only | Reads Android notifications, SMS/MMS, contacts, clipboard, and screenshots locally without cloud upload. |

## 3. System Permissions & Hardware Interfaces

- **Standard Windows APIs:** `Win32`, `WMI`, `IP Helper`, `SCM`, `Crypt32`, and `Core Audio`.
- **Micro-HUD FPS Counter:** Read-only Windows **ETW (`Microsoft-Windows-DXGI`)** or **DWM** timing — zero DLL injection.
- **Hardware Sensors, Thermal Lab, RGB & Gamepad Lab:** Local NVML, NVAPI, USB HID, Windows LampArray, optional signed **PawnIO**, and optional signed **ViGEmBus**.
- **Wi-Fi Analyzer & Windows Location Services:** Strictly opt-in — only scans nearby Wi-Fi SSIDs/BSSIDs when the tab is open, can be disabled in **Modules**, never collects or transmits GPS location, and strictly respects Windows Location Services permissions.
- **UVC Camera Control:** Uses native DirectShow (`IAMVideoProcAmp` / `IAMCameraControl`) locally with an OFF-by-default preview (zero recording or transmission).

## 4. Deleting Your Data

Open **Settings → Privacy** to turn off history recording, clear saved telemetry, disable update checks, or open the local data folder. Deleting `%LOCALAPPDATA%\com.corewatch.rust.dashboard\` removes all stored settings, history, and encrypted credentials completely.

## 5. Contact

- **General questions / issues:** [GitHub Issues](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/issues)
- **Private security or privacy reports:** [GitHub Security Advisories](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/security/advisories/new)
- **Source canonical copy:** [`PRIVACY.md` on GitHub](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/blob/main/PRIVACY.md)
