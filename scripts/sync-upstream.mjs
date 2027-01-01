import fs from 'node:fs/promises';
import path from 'node:path';

const REPO = 'jonathan820612/RustCoreWatch-Host-Engine';
const OUT_FILE = path.resolve('src/data/release.json');
const MODULES_OUT_FILE = path.resolve('src/data/modules.json');
const MODULES_RAW_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/modules-catalog.json`;
const HEADERS = {
  'User-Agent': 'RustCoreWatch-Site-Builder',
  Accept: 'application/vnd.github+json',
};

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

await main();
await syncModulesCatalog();
