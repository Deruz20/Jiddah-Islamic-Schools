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

const isPreview = process.env.PREVIEW === '1';
const enableClientFallback = process.env.PREVIEW_CLIENT_FALLBACK === '1';
const previewPasscode = process.env.PREVIEW_PASSCODE || 'JIDDAH2027';
const previewToken = process.env.PREVIEW_TOKEN || 'jiddah-nsaggu-2027-review';

function jiddahBuildGuard() {
  return {
    name: 'jiddah-build-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const keepDesignLab = process.env.KEEP_DESIGN_LAB === '1';

        // 1. Exclude /design-lab from shipped builds unless explicitly requested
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

        // 2. Preview-only robots.txt + X-Robots-Tag headers; strip /preview-notes in prod
        if (isPreview) {
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            'User-agent: *\nDisallow: /\n',
            'utf8'
          );
          fs.writeFileSync(
            path.join(distDir, '_headers'),
            '/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n',
            'utf8'
          );
          logger.info('PREVIEW=1 active: wrote Disallow-all robots.txt & X-Robots-Tag noindex headers.');
        } else {
          const notesDir = path.join(distDir, 'preview-notes');
          if (fs.existsSync(notesDir)) {
            fs.rmSync(notesDir, { recursive: true, force: true });
            logger.info('Removed internal /preview-notes from production dist/.');
          }
        }

        // 3. Enforce zero pure #000 / #000000 in shipped CSS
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

        // 4. Scan every shipped HTML page for unresolved sample / TBC placeholders
        const htmlFiles = walkFiles(distDir, '.html').filter((f) => {
          const rel = path.relative(distDir, f);
          return !rel.startsWith('design-lab') && !rel.startsWith('preview-notes');
        });
        const unresolved = new Map();
        const attrRegex = /data-(?:tbc|sample)-id="([^"]+)"/g;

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
            .map(([id, pages]) => `  - ${id} (${pages.size} page(s))`)
            .join('\n');

          if (isPreview) {
            logger.warn(
              `[jiddah-build-guard] PREVIEW=1 active. ${unresolved.size} sample/TBC placeholder group(s) active for client review:\n${summary}`
            );
            return;
          }

          throw new Error(
            `[jiddah-build-guard] Production build BLOCKED — ${unresolved.size} unresolved sample/TBC placeholder(s) remain:\n${summary}\nResolve every item in docs/OPEN_QUESTIONS.md before production deploy (or use PREVIEW=1 for client preview builds only).`
          );
        }

        logger.info('Production build guard passed: 0 unresolved placeholders, 0 pure #000 values.');
      },
    },
  };
}

export default defineConfig({
  site: 'https://example.invalid',
  integrations: [jiddahBuildGuard()],
  vite: {
    define: {
      __PREVIEW_MODE__: JSON.stringify(isPreview),
      __PREVIEW_CLIENT_FALLBACK__: JSON.stringify(isPreview && enableClientFallback),
      __PREVIEW_PASSCODE__: JSON.stringify(previewPasscode),
      __PREVIEW_TOKEN__: JSON.stringify(previewToken),
    },
  },
});
