import { pathToFileURL } from 'node:url';

// Conservative stop at the start of the expiry day; no environment bypass.
const cutoff = Date.parse('2026-12-02T00:00:00Z');

export function assertKitAllowed(command, now = Date.now()) {
  if (command !== 'generate')
    throw new Error(
      'Only offline generation on trusted schema inputs is within the Kit exception. Studio is not authorised.',
    );
  if (!Number.isFinite(now) || now >= cutoff)
    throw new Error(
      'Drizzle Kit/esbuild exception expired. Stop generation and affected release checks; verify a supported fix or obtain a separate owner decision. Do not skip the gate.',
    );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  assertKitAllowed(process.argv[2]);
