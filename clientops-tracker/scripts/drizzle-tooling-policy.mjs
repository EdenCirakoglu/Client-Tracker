import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

function installedGraph() {
  const api = createRequire(new URL('../apps/api/package.json', import.meta.url));
  const kit = createRequire(api.resolve('drizzle-kit'));
  const tsx = createRequire(kit.resolve('tsx'));
  const legacyLoader = ['@esbuild-kit/esm-loader', '@esbuild-kit/core-utils'].some((name) => {
    try {
      kit.resolve(name);
      return true;
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
      return false;
    }
  });
  return {
    kit: kit('./package.json').version,
    compilers: [kit('esbuild/package.json').version, tsx('esbuild/package.json').version],
    legacyLoader,
  };
}

export function assertKitAllowed(command, inspect = installedGraph) {
  if (command !== 'generate')
    throw new Error(
      'Only offline generation on trusted schema inputs is authorised. Studio is unavailable.',
    );
  const { kit, compilers, legacyLoader } = inspect();
  // Fail closed on a stale install or a changed dependency graph, irrespective of the date.
  if (kit !== '0.31.11' || legacyLoader || compilers[0] !== '0.25.12' || compilers[1] !== '0.28.2')
    throw new Error(
      'Unverified Drizzle Kit installation. Stop tooling and check the frozen dependency graph; no legacy-loader exception applies.',
    );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  assertKitAllowed(process.argv[2]);
