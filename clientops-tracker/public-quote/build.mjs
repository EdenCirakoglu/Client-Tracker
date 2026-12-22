import { copyFileSync, lstatSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Publish only these files, never the portal checkout or its private configuration.
const directory = fileURLToPath(new URL('./dist/', import.meta.url));
const files = {
  '_headers': './_headers',
  'robots.txt': './robots.txt',
  'index.html': './index.html',
  'client-handover-checklist/index.html': './client-handover-checklist/index.html',
  'delivery-review.png': './delivery-review.png',
  'enquiry.js': './enquiry.js',
  'service.css': './service.css',
  'journal-v3.png': '../apps/web/public/brand/journal-v3.png',
  'scope-review.png': '../docs/assets/screenshots/meridian/after-client-light-1440.png',
  'delivery-feedback.png': '../docs/product-hunt/gallery/03-changes-requested.png',
};
mkdirSync(directory, { recursive: true });
function verifyDirectory(prefix) {
  for (const entry of readdirSync(join(directory, prefix), { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (entry.isFile() && Object.hasOwn(files, path)) continue;
    if (entry.isDirectory() && Object.keys(files).some(name => name.startsWith(path + '/'))) {
      verifyDirectory(path + '/');
      continue;
    }
    throw new Error('Unexpected file in static output. Use a clean checkout.');
  }
}
if (!lstatSync(directory).isDirectory()) throw new Error('Expected a real output directory.');
verifyDirectory('');
for (const [name, source] of Object.entries(files)) {
  mkdirSync(dirname(join(directory, name)), { recursive: true });
  copyFileSync(new URL(source, import.meta.url), join(directory, name));
}
