import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

export function assertKitAllowed(command) {
  const api = createRequire(new URL('../apps/api/package.json', import.meta.url));
  const kit = createRequire(api.resolve('drizzle-kit'));
  // Only the exact frozen, patched install is supported. Never fall back to a global CLI.
  if (kit('./package.json').version !== '0.31.11')
    throw new Error('Unverified Drizzle Kit installation');
  kit('./clientops-policy.cjs').assertKitAllowed(command);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  assertKitAllowed(process.argv[2]);
