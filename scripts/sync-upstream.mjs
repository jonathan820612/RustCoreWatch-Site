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
const HEADERS = {
  'User-Agent': 'RustCoreWatch-Site-Builder',
  Accept: 'application/vnd.github+json',
};

const CORE_SHOWCASE_ITEMS = [
  {
    id: 'blossom',
    upstreamFile: 'dashboard-cover.jpg',
    localFile: 'dashboard-blossom.jpg',
    label: 'Blossom Pulse',
    title: 'Live Dashboard — Blossom Pulse (Default Theme)',
    desc: 'Real-time CPU, GPU, RAM, storage, network, security, and hardware telemetry in one native cockpit.',
    alt: 'RustCoreWatch Live Dashboard in Blossom Pulse theme',
  },
  {
    id: 'cyberpunk',
    upstreamFile: 'theme-cyberpunk-neon.jpg',
    localFile: 'theme-cyberpunk-neon.jpg',
    label: 'Cyberpunk Neon',
    title: 'Theme Preset — Cyberpunk Neon',
    desc: 'High-contrast cyan and magenta dark theme built for OLED and gaming setups.',
    alt: 'RustCoreWatch Dashboard in Cyberpunk Neon theme',
  },
  {
    id: 'slate',
    upstreamFile: 'theme-daylight-slate.jpg',
    localFile: 'theme-daylight-slate.jpg',
    label: 'Frosted Slate',
    title: 'Theme Preset — Frosted Slate',
    desc: 'Clean, legible daylight-balanced slate palette with crisp numeric hierarchy.',
    alt: 'RustCoreWatch Dashboard in Frosted Slate theme',
  },
  {
    id: 'synthwave',
    upstreamFile: 'theme-synthwave-sunset.jpg',
    localFile: 'theme-synthwave-sunset.jpg',
    label: 'Synthwave Sunset',
    title: 'Theme Preset — Synthwave Sunset',
    desc: 'Warm violet and amber dusk accents across every chart, badge, and module.',
    alt: 'RustCoreWatch Dashboard in Synthwave Sunset theme',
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
};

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
          .sort((a, b) => a.name.localeCompare(b.name));

        for (const img of images) {
          const filename = String(img.name);
          const destPath = path.join(SHOWCASE_DIR, filename);
          const dlUrl =
            img.download_url ||
            `${RAW_IMAGES_BASE}/showcase/${encodeURIComponent(filename)}`;
          try {
            await downloadBinary(dlUrl, destPath);
            activeNames.add(filename);
            const label = humanizeFilename(filename);
            extraItems.push({
              id: filename.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
              label,
              title: label,
              desc: `Screenshot synced directly from images/showcase/${filename}.`,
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
        .sort((a, b) => a.localeCompare(b));
      for (const filename of existing) {
        const label = humanizeFilename(filename);
        extraItems.push({
          id: filename.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          label,
          title: label,
          desc: `Screenshot from images/showcase/${filename}.`,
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
