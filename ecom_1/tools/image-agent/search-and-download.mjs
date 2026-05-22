import fs from 'fs';
import path from 'path';
import axios from 'axios';
import pLimit from 'p-limit';

const args = process.argv.slice(2);
function getArg(name, fallback = null) {
  const idx = args.indexOf(name);
  if (idx === -1) return fallback;
  return args[idx + 1] ?? fallback;
}

const projectRoot = getArg('--project-root', process.cwd());
const referenceMd = getArg('--reference-md', path.join(projectRoot, 'docs', 'image-sourcing-reference.md'));
const perBoard = Number(getArg('--per-board', '6'));
const limit = pLimit(4);

const PEXELS_API_KEY = process.env.PEXELS_API_KEY || '';
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || '';

const refRoot = path.join(projectRoot, 'public', '_reference');

const BOARD_DIRS = {
  light: '01-mood-lighting',
  arch: '02-architecture-environment',
  comp: '03-composition-framing',
  color: '04-color-palette',
  tex: '05-texture-material'
};

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function readFileSafe(p) {
  if (!fs.existsSync(p)) throw new Error(`Missing file: ${p}`);
  return fs.readFileSync(p, 'utf8');
}

function parseTableRows(md) {
  const lines = md.split(/\r?\n/);
  const rows = [];
  for (const line of lines) {
    if (!line.startsWith('| `ref-')) continue;
    const cols = line.split('|').map(s => s.trim());
    if (cols.length < 5) continue;
    const filename = cols[1].replace(/`/g, '');
    const subject = cols[2];
    const source = cols[3];
    const query = cols[4].replace(/`/g, '');
    rows.push({ filename, subject, source, query });
  }
  return rows;
}

function categoryFromFilename(filename) {
  if (filename.startsWith('ref-light-')) return 'light';
  if (filename.startsWith('ref-arch-')) return 'arch';
  if (filename.startsWith('ref-comp-')) return 'comp';
  if (filename.startsWith('ref-color-')) return 'color';
  if (filename.startsWith('ref-tex-')) return 'tex';
  return 'misc';
}

async function searchPexels(query, count = 10) {
  if (!PEXELS_API_KEY) return [];
  const url = 'https://api.pexels.com/v1/search';
  const { data } = await axios.get(url, {
    headers: { Authorization: PEXELS_API_KEY },
    params: { query, per_page: Math.min(count, 30), orientation: 'portrait' }
  });
  return (data.photos || []).map(photo => ({
    provider: 'pexels',
    id: String(photo.id),
    imageUrl: photo.src?.large2x || photo.src?.original || photo.src?.large,
    sourceUrl: photo.url,
    author: photo.photographer || '',
    width: photo.width,
    height: photo.height
  })).filter(x => x.imageUrl);
}

async function searchUnsplash(query, count = 10) {
  if (!UNSPLASH_ACCESS_KEY) return [];
  const url = 'https://api.unsplash.com/search/photos';
  const { data } = await axios.get(url, {
    headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` },
    params: { query, per_page: Math.min(count, 30), orientation: 'portrait' }
  });
  return (data.results || []).map(photo => ({
    provider: 'unsplash',
    id: String(photo.id),
    imageUrl: photo.urls?.regular || photo.urls?.full || photo.urls?.small,
    sourceUrl: photo.links?.html,
    author: photo.user?.name || '',
    width: photo.width,
    height: photo.height
  })).filter(x => x.imageUrl);
}

async function downloadImage(url, outPath) {
  const res = await axios.get(url, { responseType: 'stream', timeout: 30000 });
  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(outPath);
    res.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

async function main() {
  const md = readFileSafe(referenceMd);
  ensureDir(refRoot);
  for (const dir of Object.values(BOARD_DIRS)) ensureDir(path.join(refRoot, dir));

  const allRows = parseTableRows(md)
    .filter(r => Object.keys(BOARD_DIRS).includes(categoryFromFilename(r.filename)));

  const grouped = {};
  for (const row of allRows) {
    const cat = categoryFromFilename(row.filename);
    grouped[cat] ||= [];
    grouped[cat].push(row);
  }

  const globalManifest = {
    generatedAt: new Date().toISOString(),
    projectRoot,
    referenceMd,
    perBoard,
    items: []
  };

  for (const [cat, rows] of Object.entries(grouped)) {
    const boardDir = path.join(refRoot, BOARD_DIRS[cat]);
    const boardManifest = [];
    const selected = rows.slice(0, perBoard);

    for (const row of selected) {
      let results = [];
      const src = (row.source || '').toLowerCase();

      if (src.includes('pexels')) {
        results = await searchPexels(row.query, 6);
      } else if (src.includes('unsplash')) {
        results = await searchUnsplash(row.query, 6);
      } else {
        results = [];
      }

      if (!results.length) {
        boardManifest.push({ ...row, status: 'skipped', reason: 'No API source configured for this row or no results returned' });
        continue;
      }

      const picked = results[0];
      const outPath = path.join(boardDir, row.filename);

      await limit(() => downloadImage(picked.imageUrl, outPath));

      const item = {
        ...row,
        boardDir: BOARD_DIRS[cat],
        localPath: outPath,
        provider: picked.provider,
        providerId: picked.id,
        sourceUrl: picked.sourceUrl,
        author: picked.author,
        width: picked.width,
        height: picked.height,
        status: 'downloaded'
      };

      boardManifest.push(item);
      globalManifest.items.push(item);
      console.log(`Downloaded: ${row.filename} <- ${picked.provider}`);
    }

    fs.writeFileSync(path.join(boardDir, 'manifest.json'), JSON.stringify(boardManifest, null, 2), 'utf8');
  }

  fs.writeFileSync(path.join(refRoot, '_manifest.json'), JSON.stringify(globalManifest, null, 2), 'utf8');
  console.log(`Done. Saved reference images into: ${refRoot}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
