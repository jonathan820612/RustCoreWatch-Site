---
title: Standalone Windows RGB Controller (No Armoury Crate, iCUE, or OpenRGB)
description: Control motherboard, GPU, RAM, keyboard, and mouse RGB natively on Windows 10/11 via USB HID, NVAPI, PawnIO SMBus, and Win11 LampArray — zero vendor bloatware.
---

**RustCoreWatch RGB Lighting Studio** replaces heavy vendor RGB utilities and separate background servers with a single standalone native Rust lighting engine built directly into your system telemetry cockpit.

![RustCoreWatch RGB Lighting Studio](/screenshots/showcase/rgb-studio.png)

## Supported Native Hardware Backends

Zero OpenRGB server, vendor SDK daemon, or account login is required:

- **USB HID (`rgb_hid.rs`)** — Direct native HID drivers for **Gigabyte RGB Fusion 2.0** (`IT5702` / `IT8297` / `IT5711`), **ASUS Aura USB** (`0x0B05`), **MSI Mystic Light** (`0x1462` / `0x0DB0`), **ASRock Polychrome USB** (`0x26CE`), and **Razer Chroma** keyboards and mice (including varstore single-color flash-wear protection).
- **NVIDIA GPU (`rgb_nvapi.rs`)** — Direct GPU shroud and logo illumination control via `nvapi64.dll`.
- **DRAM / SMBus (`rgb_smbus.rs`)** — Direct RAM lighting control via the signed **[PawnIO](https://pawnio.eu/)** driver (no legacy `WinRing0`) with SPD memory-type safety checks that skip laptops, non-RGB JEDEC DIMMs, and SPD EEPROM addresses (`0x50–0x57`).
- **Windows 11 Dynamic Lighting (`LampArray`)** — Native integration with compatible Windows 11 peripherals and an in-app toggle.

## Effects, Thermal Reactive & Profile Sync

- **Built-in Modes:** Static, Breathing, Rainbow Wave, Dual Pulse, **Thermal CPU / GPU Reactive**, **Theme Accent Sync**, and one-click **Blackout**.
- **Master Lighting Deck:** Apply colors, brightness, and effect speed across all connected controllers at once, or override zones per device.
- **System Profile Auto-Sync:** Automatically switch lighting presets when entering **Normal**, **Work / Focus**, **Gaming**, **Streaming / Present**, or **Night** mode.
- **LAN Mesh Room Sync:** Optional encrypted room-wide lighting and profile sync across paired private-LAN PCs.

## Safety & Zero-Idle Design

- **Zero Background Waste:** Effect loops park completely idle when lighting is static or disabled.
- **Hardware Guardrails:** Paced SMBus/NVAPI rainbow updates (≤ 14 Hz) and redundant flash-write skipping protect controller hardware longevity.
- **Anti-Cheat Safe:** Uses documented HID, NVAPI, and signed PawnIO interfaces with zero DLL injection. See [Anti-Cheat Safety & Guardrails](/anti-cheat/).

---

**Ready to drop vendor RGB bloatware?** [Download RustCoreWatch](/#download) · [Explore All 34 Modules](/modules/) · [Compare vs. a Multi-App Stack](/compare/)
