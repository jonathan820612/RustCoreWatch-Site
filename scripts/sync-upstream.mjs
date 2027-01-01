import fs from 'node:fs/promises';
import path from 'node:path';

const REPO = 'jonathan820612/RustCoreWatch-Host-Engine';
const OUT_FILE = path.resolve('src/data/release.json');
const MODULES_OUT_FILE = path.resolve('src/data/modules.json');
const SHOWCASE_OUT_FILE = path.resolve('src/data/showcase.json');
const SCREENSHOTS_DIR = path.resolve('public/screenshots');
const SHOWCASE_DIR = path.join(SCREENSHOTS_DIR, 'showcase');
const RAW_IMAGES_BASE = `https://raw.githubusercontent.com/${REPO}/main/images`;
const SHOWCASE_API_URL = `https://api.github.com/repos/${REPO}/contents/images/showcase?ref=main`;
const MODULES_RAW_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/modules-catalog.json`;
const CHANGELOG_RAW_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/wiki/Release-Notes.md`;
const CHANGELOG_OUT_FILE = path.resolve('src/content/docs/changelog.md');
const HEADERS = {
  'User-Agent': 'RustCoreWatch-Site-Builder',
  Accept: 'application/vnd.github+json',
};

const CORE_SHOWCASE_ITEMS = [
  {
    id: 'blossom',
    upstreamFile: 'dashboard-cover.jpg',
    localFile: 'dashboard-blossom.jpg',
    label: 'Dashboard',
    title: 'Live Dashboard — Blossom Pulse (Default Theme)',
    desc: 'Real-time CPU, GPU, RAM, storage, network, security, and hardware telemetry in one native cockpit.',
    alt: 'RustCoreWatch Live Dashboard in Blossom Pulse theme',
  },
  {
    id: 'builder',
    upstreamFile: 'custom-installer-builder.png',
    localFile: 'custom-installer-builder.png',
    label: 'Custom Builder',
    title: 'Interactive Custom Installer Builder',
    desc: 'Pick individual modules, apply role presets, paste RCW1- stack codes, and compile a tailored Setup.exe.',
    alt: 'RustCoreWatch Interactive Custom Installer Builder GUI',
  },
];

const ACRONYMS = {
  rgb: 'RGB',
  lan: 'LAN',
  ui: 'UI',
  gpu: 'GPU',
  cpu: 'CPU',
  ssd: 'SSD',
  ssh: 'SSH',
  wsl: 'WSL',
  opnsense: 'OPNsense',
  hid: 'HID',
  hud: 'HUD',
  ai: 'AI',
  pc: 'PC',
  aio: 'AIO',
  nvme: 'NVMe',
  bios: 'BIOS',
  nas: 'NAS',
  truenas: 'TrueNAS',
  proxmox: 'Proxmox',
  api: 'API',
  vpn: 'VPN',
  dns: 'DNS',
  wifi: 'Wi-Fi',
  ultimadiagx: 'UltimaDiagX',
  jira: 'Jira',
  github: 'GitHub',
  obs: 'OBS',
  powershell: 'PowerShell',
};

const SHOWCASE_ORDER = [
  'theme-studio-emerald-matrix.png',
  'theme-cyberpunk-neon.png',
  'theme-amber-forge.png',
  'tasks-and-ports.png',
  'rgb-studio.png',
  'lan-mesh.png',
  'disk-map.png',
  'windows-system.png',
  'ultimadiagx.png',
  'snapshots-diff.png',
  'write-watch.png',
  'input-and-hid-lab.png',
  'app-center.png',
  'app-center-install-catalog.png',
  'gaming-library.png',
  'wifi-analyzer.png',
  'network-diagnostics.png',
  'network-adapters.png',
  'network-traffic-firewall.png',
  'bluetooth-devices.png',
  'startup-apps.png',
  'file-organizer.png',
  'jira-manager.png',
];

const SHOWCASE_META = {
  'theme-studio-emerald-matrix.png': {
    label: 'Theme Studio',
    moduleId: null,
    title: 'Theme Studio — Emerald Matrix & Live Customization',
    desc: '12 built-in theme presets, live surface/accent pickers, card glass opacity/blur, RGB sync, and JSON preset import/export.',
  },
  'theme-cyberpunk-neon.png': {
    label: 'Cyberpunk Neon',
    moduleId: null,
    title: 'Theme Preset — Cyberpunk Neon',
    desc: 'High-contrast magenta, ultraviolet, and cyan dark theme with Streamer Mode privacy redaction active.',
  },
  'theme-amber-forge.png': {
    label: 'Amber Forge',
    moduleId: null,
    title: 'Theme Preset — Amber Forge',
    desc: 'Warm espresso and glowing amber palette engineered for low-glare late-night sessions.',
  },
  'tasks-and-ports.png': {
    label: 'Tasks & Ports',
    moduleId: 'tasksports',
    title: 'Tasks, Windows Services & Open Ports Inspector',
    desc: 'Live CPU/GPU/RAM and per-core utilization graphs, grouped process families, priority/affinity controls, File Locksmith, and PATH editor.',
  },
  'windows-system.png': {
    label: 'Windows System',
    moduleId: 'winsystem',
    title: 'Windows System — Reversible OS Preferences',
    desc: '36 build-aware privacy, lockout safety, Explorer/taskbar UX, and performance tweaks with automatic snapshot rollback and JSON presets.',
  },
  'snapshots-diff.png': {
    label: 'Snapshots & Diff',
    moduleId: 'snapshots',
    title: 'System Snapshots & "What Changed?" Diff',
    desc: 'Scheduled auto-snapshots, 4-column Before vs. After diffs across apps, startup, services, and drivers, plus a correlated System Change Timeline.',
  },
  'write-watch.png': {
    label: 'SSD Write Monitor',
    moduleId: 'writewatch',
    title: 'SSD Write Monitor (WriteWatch)',
    desc: 'Live per-process SSD write rates, projected GB/day and TB/yr burn verdicts, drive SMART health strip, and opt-in Hot-File Watcher.',
  },
  'wifi-analyzer.png': {
    label: 'Wi-Fi Analyzer',
    moduleId: 'netmanager',
    title: 'Wi-Fi Analyzer — Native Win32 WLAN',
    desc: '2.4/5/6 GHz channel spectrum overlap curves, congestion alerts, live walk-around RSSI survey, and nearby AP security audit.',
  },
  'startup-apps.png': {
    label: 'Startup Apps',
    moduleId: 'startup',
    title: 'Startup Apps Manager',
    desc: 'Inspect, toggle, add, or remove Windows boot registry and Startup folder entries with Admin and Missing Target badges.',
  },
  'rgb-studio.png': {
    label: 'RGB Studio',
    moduleId: 'rgbstudio',
    title: 'RGB Lighting Studio — Standalone Native Engine',
    desc: 'Direct USB HID, NVAPI GPU, SMBus DRAM, and Win11 LampArray lighting across 6 live controllers — zero OpenRGB required.',
  },
  'lan-mesh.png': {
    label: 'LAN Mesh',
    moduleId: 'homelab',
    title: 'CoreWatch LAN Mesh & Homelab Fleet',
    desc: 'Opt-in encrypted private-LAN peer discovery, live peer telemetry, Quick-Drop, remote shutdown, and SHA-256 fleet update push.',
  },
  'disk-map.png': {
    label: 'Disk Map',
    moduleId: 'diskmap',
    title: 'Disk Map & Storage Inspector',
    desc: 'Multithreaded visual storage treemap, largest local offenders, extension breakdown, and Safe Recycle cleanup.',
  },
  'ultimadiagx.png': {
    label: 'UltimaDiagX',
    moduleId: 'diagx',
    title: 'UltimaDiagX — Crash & Event Log Diagnostics',
    desc: 'Parallel 10-channel Windows Event Log analysis, Kernel-Power 41 culprit guidance, subsystem health strip, and burst collapsing.',
  },
  'input-and-hid-lab.png': {
    label: 'Input & HID Lab',
    moduleId: 'gamepad',
    title: 'Input & HID Diagnostics Lab',
    desc: 'Live virtual controller visualizer, analog stick drift & circularity plots, rumble testing, and software deadzone calibration.',
  },
  'app-center.png': {
    label: 'App Center',
    moduleId: 'apps',
    title: 'App Center — Installed Apps & Updates',
    desc: 'Unified Windows Registry, WinGet, Chocolatey, and Scoop inventory with bulk uninstall, leftover scanning, and bundle export.',
  },
  'app-center-install-catalog.png': {
    label: 'Install Catalog',
    moduleId: 'apps',
    title: 'App Center — Curated Install Catalog',
    desc: '102 curated developer, utility, gaming, and homelab packages with 1-click WinGet/Chocolatey/Scoop installation.',
  },
  'gaming-library.png': {
    label: 'Gaming Library',
    moduleId: 'steamprofile',
    title: 'Multi-Store Gaming Library',
    desc: 'Unified Steam, Epic Games, GOG, EA, and Ubisoft library browser with local manifest detection, disk size, and Game Roulette.',
  },
  'network-diagnostics.png': {
    label: 'Network Diagnostics',
    moduleId: 'netmanager',
    title: 'Network Manager — 4-Stage Diagnostics & Dropout Recorder',
    desc: 'Ordered Adapter → Gateway → DNS → Internet checks, intermittent dropout recorder, and active ping/traceroute/port probes.',
  },
  'network-adapters.png': {
    label: 'Network Adapters',
    moduleId: 'netmanager',
    title: 'Network Adapters & DNS Provisioning',
    desc: 'Inspect physical and Bluetooth adapters, switch DHCP/Static IPv4, and apply 1-click Cloudflare, Google, or Quad9 DNS.',
  },
  'network-traffic-firewall.png': {
    label: 'Traffic & Firewall',
    moduleId: 'netmanager',
    title: 'Live Per-App Network Traffic & Firewall Blocker',
    desc: 'Real-time per-application bandwidth and remote endpoint inspection with signer verification and 1-click Windows Firewall blocking.',
  },
  'bluetooth-devices.png': {
    label: 'Bluetooth Devices',
    moduleId: 'gamingdevices',
    title: 'Bluetooth Devices & Wireless Peripherals',
    desc: 'Manage Bluetooth radios, wireless controllers, earbuds, and headsets with live battery levels and 1-click connect/disconnect.',
  },
  'file-organizer.png': {
    label: 'File Organizer',
    moduleId: 'organizer',
    title: 'Rule-Based File Organizer',
    desc: 'Automated native Rust file sorter with custom extension rules, SHA-256 duplicate finder, dry-run preview, and 1-click undo.',
  },
  'jira-manager.png': {
    label: 'Jira Manager',
    moduleId: 'jira',
    title: 'Jira Manager',
    desc: 'Native Jira Cloud and Data Center workspace with DPAPI-encrypted credentials, quick JQL presets, and inline issue actions.',
  },
};

function sortShowcaseNames(a, b) {
  const ia = SHOWCASE_ORDER.indexOf(String(a).toLowerCase());
  const ib = SHOWCASE_ORDER.indexOf(String(b).toLowerCase());
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1;
  if (ib !== -1) return 1;
  return String(a).localeCompare(String(b));
}

function humanizeFilename(filename) {
  const stem = filename.replace(/\.(png|jpe?g|webp)$/i, '');
  const parts = stem
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS[lower]) return ACRONYMS[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    });
  return parts.join(' ') || stem;
}

function parseChecksums(text) {
  const map = new Map();
  for (const line of String(text || '').split(/\r?\n/)) {
    const match = line.trim().match(/^([0-9a-fA-F]{64})\s+\*?(.+)$/);
    if (match) {
      map.set(match[2].trim(), match[1].toUpperCase());
    }
  }
  return map;
}

async function main() {
  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases?per_page=5`,
      { headers: HEADERS, signal: AbortSignal.timeout(10000) }
    );
    if (!res.ok) {
      throw new Error(`GitHub Releases API returned HTTP ${res.status}`);
    }
    const releases = await res.json();
    if (!Array.isArray(releases) || releases.length === 0) {
      throw new Error('No releases returned from GitHub API');
    }
    const chosen =
      releases.find((r) =>
        (r.assets || []).some((a) => /Setup\.exe$/i.test(a.name))
      ) || releases[0];

    const assets = Array.isArray(chosen.assets) ? chosen.assets : [];
    const setupAsset = assets.find((a) => /Setup\.exe$/i.test(a.name)) || null;
    const portableAsset = assets.find((a) => /Portable\.zip$/i.test(a.name)) || null;
    const sumsAsset = assets.find((a) => /SHA256SUMS\.txt$/i.test(a.name)) || null;

    let checksums = new Map();
    if (sumsAsset?.browser_download_url) {
      const sRes = await fetch(sumsAsset.browser_download_url, {
        headers: HEADERS,
        signal: AbortSignal.timeout(10000),
      });
      if (sRes.ok) {
        checksums = parseChecksums(await sRes.text());
      }
    }

    const tag = String(chosen.tag_name || '').trim();
    const version = tag.replace(/^v/i, '');
    const payload = {
      tag,
      version,
      name: String(chosen.name || `RustCoreWatch ${tag}`),
      publishedAt: String(chosen.published_at || ''),
      htmlUrl: String(
        chosen.html_url || `https://github.com/${REPO}/releases/tag/${tag}`
      ),
      prerelease: Boolean(chosen.prerelease),
      setup: setupAsset
        ? {
            name: setupAsset.name,
            url: setupAsset.browser_download_url,
            sizeBytes: Number(setupAsset.size || 0),
            sha256: checksums.get(setupAsset.name) || '',
          }
        : null,
      portable: portableAsset
        ? {
            name: portableAsset.name,
            url: portableAsset.browser_download_url,
            sizeBytes: Number(portableAsset.size || 0),
            sha256: checksums.get(portableAsset.name) || '',
          }
        : null,
      checksumsUrl: sumsAsset?.browser_download_url || '',
      syncedAt: new Date().toISOString(),
    };

    await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(
      `[sync-upstream] Synced ${payload.tag} (Setup SHA-256: ${
        payload.setup?.sha256 ? 'OK' : 'MISSING'
      })`
    );
  } catch (err) {
    try {
      await fs.access(OUT_FILE);
      console.warn(
        `[sync-upstream] Keeping existing release.json (${err.message})`
      );
    } catch {
      console.error(`[sync-upstream] Failed and no fallback release.json exists: ${err.message}`);
      process.exit(1);
    }
  }
}

async function syncModulesCatalog() {
  await fs.mkdir(path.dirname(MODULES_OUT_FILE), { recursive: true });
  try {
    const res = await fetch(MODULES_RAW_URL, {
      headers: { 'User-Agent': 'RustCoreWatch-Site-Builder' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      throw new Error(`Modules catalog fetch returned HTTP ${res.status}`);
    }
    const raw = await res.json();
    const presets = Array.isArray(raw.presets)
      ? raw.presets.map((p) => ({
          id: String(p.id || ''),
          name: String(p.name || ''),
          description: String(p.description || ''),
        }))
      : [];
    const modules = Array.isArray(raw.modules)
      ? raw.modules.map((m) => ({
          id: String(m.id || ''),
          name: String(m.name || ''),
          shortName: String(m.shortName || m.name || ''),
          icon: String(m.icon || '🧩'),
          group: String(m.group || 'Other'),
          description: String(m.description || ''),
          installerTypes: Array.isArray(m.installerTypes)
            ? m.installerTypes.map(String)
            : [],
          defaultEnabled: Boolean(m.defaultEnabled),
        }))
      : [];
    const groups = new Set(modules.map((m) => m.group));
    const payload = {
      presets,
      modules,
      syncedAt: new Date().toISOString(),
    };
    await fs.writeFile(MODULES_OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(
      `[sync-upstream] Synced ${modules.length} modules across ${groups.size} groups`
    );
  } catch (err) {
    try {
      await fs.access(MODULES_OUT_FILE);
      console.warn(
        `[sync-upstream] Keeping existing modules.json (${err.message})`
      );
    } catch {
      console.error(
        `[sync-upstream] Failed and no fallback modules.json exists: ${err.message}`
      );
      process.exit(1);
    }
  }
}

async function downloadBinary(url, destPath) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'RustCoreWatch-Site-Builder' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(destPath, buf);
}

async function syncImagesAndShowcase() {
  await fs.mkdir(SCREENSHOTS_DIR, { recursive: true });
  await fs.mkdir(SHOWCASE_DIR, { recursive: true });

  let coreSynced = 0;
  for (const item of CORE_SHOWCASE_ITEMS) {
    const destPath = path.join(SCREENSHOTS_DIR, item.localFile);
    try {
      await downloadBinary(`${RAW_IMAGES_BASE}/${item.upstreamFile}`, destPath);
      coreSynced += 1;
    } catch (err) {
      console.warn(
        `[sync-upstream] Keeping existing ${item.localFile} (${err.message})`
      );
    }
  }

  const extraItems = [];
  let listingSucceeded = false;
  const activeNames = new Set();

  try {
    const res = await fetch(SHOWCASE_API_URL, {
      headers: HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (res.status === 404) {
      listingSucceeded = true;
    } else if (!res.ok) {
      throw new Error(`GitHub contents API returned HTTP ${res.status}`);
    } else {
      const entries = await res.json();
      if (Array.isArray(entries)) {
        listingSucceeded = true;
        const images = entries
          .filter(
            (e) =>
              e.type === 'file' && /\.(png|jpe?g|webp)$/i.test(String(e.name || ''))
          )
          .sort((a, b) => sortShowcaseNames(a.name, b.name));

        for (const img of images) {
          const filename = String(img.name);
          const destPath = path.join(SHOWCASE_DIR, filename);
          const dlUrl =
            img.download_url ||
            `${RAW_IMAGES_BASE}/showcase/${encodeURIComponent(filename)}`;
          try {
            await downloadBinary(dlUrl, destPath);
            activeNames.add(filename);
            const meta = SHOWCASE_META[filename.toLowerCase()];
            const label = meta?.label || humanizeFilename(filename);
            extraItems.push({
              id: filename.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
              label,
              title: meta?.title || label,
              desc: meta?.desc || `Screenshot synced directly from images/showcase/${filename}.`,
              moduleId: meta?.moduleId || null,
              src: `/screenshots/showcase/${encodeURIComponent(filename)}`,
              alt: `RustCoreWatch — ${label}`,
            });
          } catch (err) {
            console.warn(
              `[sync-upstream] Failed downloading showcase image ${filename} (${err.message})`
            );
          }
        }
      }
    }
  } catch (err) {
    console.warn(
      `[sync-upstream] Skipping extra showcase sync (${err.message})`
    );
  }

  if (listingSucceeded) {
    try {
      const existing = await fs.readdir(SHOWCASE_DIR);
      for (const name of existing) {
        if (!activeNames.has(name) && /\.(png|jpe?g|webp)$/i.test(name)) {
          await fs.rm(path.join(SHOWCASE_DIR, name), { force: true });
        }
      }
    } catch {
      // Ignore cleanup issues.
    }
  } else {
    try {
      const existing = (await fs.readdir(SHOWCASE_DIR))
        .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
        .sort(sortShowcaseNames);
      for (const filename of existing) {
        const meta = SHOWCASE_META[filename.toLowerCase()];
        const label = meta?.label || humanizeFilename(filename);
        extraItems.push({
          id: filename.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          label,
          title: meta?.title || label,
          desc: meta?.desc || `Screenshot from images/showcase/${filename}.`,
          moduleId: meta?.moduleId || null,
          src: `/screenshots/showcase/${encodeURIComponent(filename)}`,
          alt: `RustCoreWatch — ${label}`,
        });
      }
    } catch {
      // No local showcase fallback.
    }
  }

  const items = [
    ...CORE_SHOWCASE_ITEMS.map((item) => ({
      id: item.id,
      label: item.label,
      title: item.title,
      desc: item.desc,
      moduleId: null,
      src: `/screenshots/${item.localFile}`,
      alt: item.alt,
    })),
    ...extraItems,
  ];

  await fs.writeFile(
    SHOWCASE_OUT_FILE,
    JSON.stringify({ items, syncedAt: new Date().toISOString() }, null, 2) + '\n',
    'utf8'
  );
  console.log(
    `[sync-upstream] Synced ${coreSynced} core screenshots + ${extraItems.length} extra showcase image(s)`
  );
}

await main();
await syncModulesCatalog();
await syncImagesAndShowcase();
await syncChangelog();

async function syncChangelog() {
  await fs.mkdir(path.dirname(CHANGELOG_OUT_FILE), { recursive: true });
  try {
    const res = await fetch(CHANGELOG_RAW_URL, {
      headers: { 'User-Agent': 'RustCoreWatch-Site-Builder' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      throw new Error(`Release-Notes.md fetch returned HTTP ${res.status}`);
    }
    let body = await res.text();
    body = body.replace(/^\uFEFF/, '');
    body = body.replace(/^#\s+Release Notes\s*\r?\n+/, '');
    body = body.replace(/^---\s*\r?\n+/, '');
    const frontmatter = [
      '---',
      'title: Release Notes & Changelog',
      'description: Full release history and version changelog for RustCoreWatch — native Rust Windows telemetry, Thermal & Cooling Lab, standalone RGB studio, diagnostics, and homelab monitor.',
      '---',
      '',
    ].join('\n');
    await fs.writeFile(CHANGELOG_OUT_FILE, frontmatter + body.trimStart() + '\n', 'utf8');
    console.log('[sync-upstream] Synced changelog.md from Release-Notes.md');
  } catch (err) {
    try {
      await fs.access(CHANGELOG_OUT_FILE);
      console.warn(
        `[sync-upstream] Keeping existing changelog.md (${err.message})`
      );
    } catch {
      console.error(
        `[sync-upstream] Failed and no fallback changelog.md exists: ${err.message}`
      );
      process.exit(1);
    }
  }
}
