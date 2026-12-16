import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

/** Oznaka ove verzije (scripts/build-id.mjs je upiše u public/version.json prije builda); u razvoju 'dev' = bez provjere. */
function buildId(phase: string): string {
  if (phase === PHASE_DEVELOPMENT_SERVER) return 'dev';
  try {
    return (JSON.parse(readFileSync(join(process.cwd(), 'public/version.json'), 'utf8')) as { id?: string }).id ?? 'dev';
  } catch {
    return 'dev';
  }
}

/**
 * Statična stranica (`next build` → out/): može na bilo koji hosting (Netlify, Vercel, Cloudflare Pages, nginx).
 * trailingSlash: /bs/privacy/ → out/bs/privacy/index.html, radi i na običnom statičnom serveru.
 */
const nextConfig = (phase: string): NextConfig => ({
  env: { NEXT_PUBLIC_BUILD_ID: buildId(phase) },
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
});

export default nextConfig;
