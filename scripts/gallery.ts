import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { demos, type DemoId } from '../src/content/mediaData.ts';
import type { Plugin } from 'vite';

// Only reviewed, public entry pages may be used. No model or texture is copied.
// A changed or unavailable entry falls back to the original live demo.
const entries = {
  calisson: 'd424f4e807f7731c4349c3abc260b3072303c44324c48913a49b408959d949d5',
  'omega-speedmaster': 'f8ca44d669164ce49402e284bdb26721f8f4ee9ff98f1f603561bfd2c001b1dc',
  'diamond-ring': 'a3bdf9b2aeabf5f639cb2c8802768d23761c2784b42c7d58b0b2bf932cfb5279',
  birkin: '546702d3306c4cc7bbeed4f2957222e5e8eaf691ef57246ed258673b7c51d4c2',
  firenze: '6a78851cf2629f8bd04b998aef964e0e91fff1008ace1ce6b4ba786e40dba5db',
  cloudflyer: '23adb1d19760a931ea9dfa3d4b1ab8c774687f8624a3e417c05132612cf9a260',
  'carter-fly-protect-w': '953f4333abde93bc6b78f0daf89662057d3a182e63ef9f4b458c83ab58888f49',
};

const scenes: Partial<Record<DemoId, [string, string]>> = {
  birkin: ['Hermes%20Birkin.html', 'a31b36db1fee434b65e8680b0aedf808aa7a606f0c137b0c24492d0153f21042'],
  firenze: ['MF_INTERNATIONAL_Firenze.html', 'c4123683c759daa325899dcd6541d76d5bb4fcfef93c4133472f7ac5a91c4751'],
};

async function readEntry(url: string | URL, digest: string) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== digest) throw new Error(`Review updated entry at ${url} before using it (${actual})`);
  return bytes.toString('utf8');
}

function page(html: string, base: string, locale: string, script = '') {
  const meta = '<meta charset="utf-8"><meta name="robots" content="noindex,nofollow">';
  return html.replace(/<html([^>]*?) lang="[^"]*"/i, `<html$1 lang="${locale}"`)
    .replace(/<head\b[^>]*>/i, () => `<head>${meta}${base ? `<base href="${base}">` : ''}`)
    .replace('</body>', () => `${script}</body>`);
}

async function buildGallery() {
  const pages = new Map<string, string>();
  const translation = await readFile('scripts/gallery-language.js', 'utf8');
  await Promise.all(demos.map(async ({ id, url, translations }) => {
    const source = new URL(url);
    const base = new URL('.', source).href;
    const scene = scenes[id];
    let html, child;
    try {
      html = await readEntry(url, entries[id]);
      if (id === 'cloudflyer') {
        // model-viewer also resolves some resources against window.location.
        html = html.replace(/(src|ios-src|environment-image)="([^":]+\.(?:glb|hdr|usdz))"/g,
          (_, attr: string, name: string) => `${attr}="${base}${name}"`);
      }
      if (scene) {
        // The panel and the canvas need to share an origin to communicate.
        child = await readEntry(new URL(scene[0], base), scene[1]);
        html = html.replace(`src="${scene[0]}"`, '')
          .replace('</iframe>', '</iframe><script>document.getElementById("iframe").src = new URL("./scene", location.href).href;</script>')
          .replace(/<script src="[^"]+\/entries\/entry-server-routing\.[^"]+"[^>]*><\/script>/g, '')
          .replace(/<link rel="modulepreload"[^>]+>/g, '');
      }
    } catch (error) {
      console.warn(`[gallery] ${id} fallback: ${String(error)}`);
      html = null;
    }
    for (const locale of translations) {
      const folder = `gallery/${locale}/${id}`;
      if (child) pages.set(`${folder}/scene.html`, page(child, base, locale));
      const output = html
        ? page(html, base, locale, `<script>${translation}</script>`)
        : `<!doctype html><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${url}">`;
      pages.set(`${folder}/show.html`, output);
    }
  }));
  return pages;
}

export function gallery(): Plugin {
  return {
    name: 'gallery',
    apply: (_, env) => !env.isSsrBuild,
    async generateBundle() {
      for (const [fileName, source] of await buildGallery()) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
    configureServer(server) {
      let pages: ReturnType<typeof buildGallery> | undefined;
      server.watcher.on('change', path => {
        if (path.endsWith('gallery-language.js')) pages = undefined;
      });
      server.middlewares.use('/gallery', async (request, response, next) => {
        pages ??= buildGallery();
        const path = request.url?.split('?')[0] ?? '';
        const html = (await pages).get(`gallery${path}.html`);
        if (!html) return next();
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(html);
      });
    },
  };
}
