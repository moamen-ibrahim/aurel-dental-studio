// Downloads every photograph listed in src/data/photos.js into public/images/.
// Usage: npm run images
// Requires internet access to images.unsplash.com. Existing files are overwritten.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { photos, remoteUrl } from '../src/data/photos.js';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
await mkdir(outDir, { recursive: true });

let failed = 0;
for (const [key, photo] of Object.entries(photos)) {
  const url = remoteUrl(photo);
  try {
    const res = await fetch(url);
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !type.startsWith('image/')) throw new Error(`HTTP ${res.status} (${type || 'no content-type'})`);
    const bytes = Buffer.from(await res.arrayBuffer());
    await writeFile(join(outDir, photo.file), bytes);
    console.log(`ok      ${photo.file}  ${(bytes.length / 1024).toFixed(0)} KB  (${key})`);
  } catch (error) {
    failed += 1;
    console.error(`FAILED  ${photo.file}  (${key}): ${error.message}`);
  }
}

if (failed) {
  console.error(`\n${failed} image(s) could not be downloaded. The site still works: it falls back to the remote URLs.`);
  process.exitCode = 1;
} else {
  console.log('\nAll images saved to public/images/.');
}
