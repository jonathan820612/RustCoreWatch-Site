---
title: Thermal & Cooling Lab — Open-Source Windows Fan Curves & AIO Monitor
description: Monitor CPU, GPU, VRM, NVMe, and AIO coolant temperatures, build custom PWM fan curves with pump safety floors, and detect bearing wear or pump stalls in native Rust.
---

**Thermal & Cooling Lab** combines system-wide temperature monitoring, manual PWM and custom curve control, AIO pump protection, and automated cooling-health diagnostics inside a fast native Rust Windows app.

![RustCoreWatch Thermal & Cooling Lab](/screenshots/showcase/thermal-lab.png)

## Multi-Bus Sensor Telemetry

- **CPU, GPU, VRM, RAM & NVMe:** Real-time die/hotspot temperatures, clock speeds, wattage, throttle indicators, and drive SMART temperatures.
- **NVIDIA & AMD Native APIs:** Direct `NVML` / `NVAPI` telemetry without extra vendor overlays.
- **Signed PawnIO Driver (No Legacy `WinRing0`):** Optional signed **[PawnIO](https://pawnio.eu/)** sensor backend provides deep Ryzen/Intel CPU die and SuperIO motherboard fan/pump telemetry while remaining friendly with modern Windows security and anti-cheat software.

## Custom Fan Curves & AIO Pump Protection

- **Per-Header PWM & Curves:** Set fixed duties or smooth multi-point curves with configurable **hysteresis** to prevent distracting fan ramping.
- **Manual AIO Pump Header Override:** Designate any SuperIO header (`CPU_OPT`, `SYS_FAN`, etc.) as your AIO pump so it stays visibly identified and protected.
- **Hard Pump Safety Floor:** Enforces a non-zero minimum duty floor on pump headers and aquacomputer/NZXT Kraken AIO backends to help prevent accidental 0% pump stalls.

## Automated Cooling Health Diagnostics

- **Bearing Wear & Stall Detection:** Flags stalled, erratic, or degrading fans while cleanly excluding intentional GPU zero-dB idle states.
- **Smart Alerts Integration:** Trigger native Windows toast alerts on sustained thermal spikes, low fan RPM floors, NVMe temperatures, or throttling events.
- **Interactive Motherboard Blueprint:** Optional drag-and-snap SVG PCB layout mapper showing live SuperIO RPMs, AIO pump bindings, and custom CPU/GPU/RAM/NVMe sensor readouts right on your board map.

![Interactive Motherboard Blueprint](/screenshots/showcase/motherboard-blueprint.png)

---

**Ready for quieter, safer cooling?** [Download RustCoreWatch](/#download) · [Explore All 34 Modules](/modules/) · [Anti-Cheat Safety](/anti-cheat/)
