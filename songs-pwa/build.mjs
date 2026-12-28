import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(root, 'public');
const output = path.join(root, 'dist');
process.chdir(root);
const songsDirectory = path.join(source, 'songs');
const songs = (await readdir(songsDirectory, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.toLocaleLowerCase('en').endsWith('.txt'))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, 'kn'));

await mkdir(output, { recursive: true });
for (const entry of await readdir(output)) {
  await rm(path.join(output, entry), { recursive: true, force: true });
}
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
await writeFile(path.join(output, 'songs.json'), `${JSON.stringify(songs, null, 2)}\n`, 'utf8');
console.log(`Built ${songs.length} songs into ${output}`);




