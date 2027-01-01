---
title: Windows Crash Analyzer, SSD Write Monitor & Storage Treemap
description: Diagnose Kernel-Power 41 restarts with UltimaDiagX, monitor SSD TBW burn rates with WriteWatch, visualize disk space with Disk Map, and diff system changes with Snapshots.
---

RustCoreWatch bundles five native Windows diagnostic and storage utilities so you can pinpoint crashes, spot runaway SSD writers, reclaim gigabytes safely, and track what changed on your PC — all without installing five separate utilities.

## UltimaDiagX — Crash & Event Log Diagnostics

Scans 10 Windows Event Log channels in parallel to explain unexpected restarts (**Kernel-Power 41**), BSOD crash dumps, WHEA hardware errors, service failures, and driver updates with plain-English guidance, burst collapsing, subsystem health cards, and clickable timeline filtering.

![UltimaDiagX — Crash & Event Log Diagnostics](/screenshots/showcase/ultimadiagx.png)

## WriteWatch — Live SSD Write & Wear Monitor

Tracks real-time per-process write rates (`B/s`–`MB/s`), write IOPS, session bytes written, and projected **GB/day & TB/yr TBW burn rates** alongside a drive-level SMART health strip. Includes an opt-in zero-idle **Hot-File Watcher** to catch the exact files being rewritten continuously.

![SSD Write Monitor (WriteWatch)](/screenshots/showcase/write-watch.png)

## Disk Map & Partitioner — Visual Storage Treemap

A fast multithreaded visual treemap inspired by WizTree that maps every folder and file across your drives, surfaces largest local offenders, breaks down file extensions, and provides a **Safe Recycle** cleanup preview plus an integrated **Disk Partitioner** (pending-op queue, resize/split wizard, MBR → GPT pre-flight, BitLocker badges, and `.vhdx` management).

![Disk Map & Storage Inspector](/screenshots/showcase/disk-map.png)

## Tasks, Services, Ports & File Locksmith

Live **CPU / GPU / RAM** and per-core utilization graphs, grouped process families with real icons, Windows Services health inspector, open TCP/UDP listening sockets, **File Locksmith** (*"who's locking this file?"*), and a visual **PATH Editor**. Anti-cheat and core Windows services are protected from accidental termination.

![Tasks, Windows Services & Open Ports Inspector](/screenshots/showcase/tasks-and-ports.png)

## System Snapshots & "What Changed?" Diff

Capture lightweight JSON baselines (or enable scheduled **Auto-Snapshots**) covering Installed Apps, Startup entries, Windows Services, PnP Drivers, `hosts`, and network settings. Compare **Before vs. After** in a 4-column diff alongside a correlated **System Change Timeline** linking recent installs/updates directly to crashes or errors.

![System Snapshots & Diff](/screenshots/showcase/snapshots-diff.png)

---

**Diagnose faster without bloated toolkits.** [Download RustCoreWatch](/#download) · [Explore All 34 Modules](/modules/) · [Compare vs. a Multi-App Stack](/compare/)
