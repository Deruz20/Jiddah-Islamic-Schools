import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function walkFiles(dir, ext, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, ext, results);
    } else if (entry.name.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

function jiddahBuildGuard() {
  return {
    name: 'jiddah-build-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const keepDesignLab = process.env.KEEP_DESIGN_LAB === '1';
        const allowTbcPreview = process.env.ALLOW_TBC_PREVIEW === '1';

        // 1. Exclude /design-lab from shipped production builds
        const designLabDir = path.join(distDir, 'design-lab');
        const designLabFile = path.join(distDir, 'design-lab.html');
        if (!keepDesignLab) {
          if (fs.existsSync(designLabDir)) {
            fs.rmSync(designLabDir, { recursive: true, force: true });
            logger.info('Removed non-shipped /design-lab from dist/.');
          }
          if (fs.existsSync(designLabFile)) {
            fs.rmSync(designLabFile, { force: true });
          }
        }

        // 2. Enforce zero pure #000 / #000000 in shipped CSS
        const cssFiles = walkFiles(distDir, '.css');
        const pureBlackHits = [];
        for (const f of cssFiles) {
          const css = fs.readFileSync(f, 'utf8');
          if (/#000000\b|#000(?![0-9a-fA-F])/i.test(css)) {
            pureBlackHits.push(path.relative(distDir, f));
          }
        }
        if (pureBlackHits.length > 0) {
          throw new Error(
            `[jiddah-build-guard] Pure black (#000/#000000) forbidden by brand palette; found in: ${pureBlackHits.join(', ')}`
          );
        }

        // 3. Scan every shipped HTML page for unresolved TBC placeholders
        const htmlFiles = walkFiles(distDir, '.html').filter(
          (f) => !path.relative(distDir, f).startsWith('design-lab')
        );
        const unresolved = new Map();
        const attrRegex = /data-tbc-id="([^"]+)"/g;

        for (const file of htmlFiles) {
          const html = fs.readFileSync(file, 'utf8');
          const rel = path.relative(distDir, file);
          let match;
          while ((match = attrRegex.exec(html)) !== null) {
            const id = match[1];
            if (!unresolved.has(id)) unresolved.set(id, new Set());
            unresolved.get(id).add(rel);
          }
        }

        if (unresolved.size > 0) {
          const summary = [...unresolved.entries()]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([id, pages]) => `  - ${id}: ${[...pages].join(', ')}`)
            .join('\n');

          if (allowTbcPreview) {
            logger.warn(
              `[jiddah-build-guard] ALLOW_TBC_PREVIEW=1 active. Unresolved placeholders detected (would fail production build):\n${summary}`
            );
            return;
          }

          throw new Error(
            `[jiddah-build-guard] Production build BLOCKED — ${unresolved.size} unresolved TBC placeholder(s) remain:\n${summary}\nResolve these items in docs/OPEN_QUESTIONS.md (or run with ALLOW_TBC_PREVIEW=1 for staging previews only).`
          );
        }

        logger.info('Production build guard passed: 0 unresolved TBC placeholders, 0 pure #000 values, /design-lab excluded.');
      },
    },
  };
}

export default defineConfig({
  site: 'https://example.invalid',
  integrations: [jiddahBuildGuard()],
});
