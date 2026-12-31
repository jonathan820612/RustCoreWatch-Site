---
title: Security Policy & Verification
description: Vulnerability reporting, SHA-256 download verification, Windows Defender audits, RustSec checks, and privilege boundaries for RustCoreWatch.
---

## Supported Versions

| Edition / Branch | Status | Security & Anti-Cheat Updates |
| --- | --- | --- |
| **RustCoreWatch `v2.4.x` (`main` / `dev-beta`)** | Active Flagship | Full security patches, Defender audits, and Anti-Cheat Guardrails |
| **Legacy PowerShell (`v0.9.3`)** | End-of-Life | Archived — no new features or security updates |

## Report a Vulnerability

Use [GitHub's private vulnerability reporting form](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/security/advisories/new). Please include your RustCoreWatch version, Windows build, affected feature, expected impact, and private reproduction steps (with tokens/credentials redacted).

- Machine-readable contact file: [`/.well-known/security.txt`](https://rustcorewatch.com/.well-known/security.txt)
- Anti-cheat false positives or blocks: open an issue or private advisory with the game title, anti-cheat name/error code, and RustCoreWatch version.

## Verify a Download (SHA-256)

Every release attaches `RustCoreWatch-*-SHA256SUMS.txt` on [GitHub Releases](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/releases). Verify in PowerShell before running:

```powershell
Get-FileHash -LiteralPath ".\RustCoreWatch-*-Setup.exe" -Algorithm SHA256
```

Compare the uppercase hex digest against the checksum shown on the [home page](/#download) or in `SHA256SUMS.txt`.

:::note[Beta Signing Notice]
Current `v2.4.0-beta.*` builds are compiled cleanly from public source via GitHub Actions (`windows-latest`), but are not yet Authenticode-signed. Windows SmartScreen may show an unknown publisher warning until code signing is enabled. Always verify the SHA-256 checksum against GitHub Releases.
:::

## Automated Build & Security Audits

- **Anti-Cheat Static Audit (`build/Test-AntiCheatAudit.ps1`):** Scans all Rust source files and fails the build if any injection, process memory R/W, global hook, `SendInput`, `SeDebugPrivilege`, or `WinRing0` symbol is present.
- **Windows Defender Audit (`build/Test-DefenderAudit.ps1`):** Scans final release artifacts (`RustCoreWatch.exe`, `Portable.zip`, `Setup.exe`) in an unexcluded temp directory via `MpCmdRun.exe` and checks static behavioral guardrails.
- **RustSec Dependency Audit:** Automated GitHub Actions checks `Cargo.lock` on PRs, pushes to `main`, weekly schedules, and published releases.

## Privilege Model & Credential Storage

- **Least-Privilege Default:** Runs in **Standard User mode** by default; elevation (UAC) is only needed for `PawnIO` die temps/SMBus RAM RGB, system service/power controls, or SMART/NVMe pass-through.
- **Per-User Encryption:** API keys and LAN Mesh paired peer keys are encrypted via **Windows DPAPI (`CryptProtectData`)**.
- **Local Plugin SDK:** Plugins inside `%LOCALAPPDATA%\com.corewatch.rust.dashboard\plugins\` execute with your Windows user permissions — only install third-party plugins you trust.

Full canonical source: [`SECURITY.md` on GitHub](https://github.com/jonathan820612/RustCoreWatch-Host-Engine/blob/main/SECURITY.md).
