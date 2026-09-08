import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as asar from '@electron/asar';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = join(root, 'dist-single/index.html');
const exePath = join(root, 'release/TessaUndFufu-Portable.exe');
const asarPath = join(root, 'release/win-unpacked/resources/app.asar');
const sevenZip = join(root, 'node_modules/7zip-bin/win/x64/7za.exe');
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const info = path => { const stat = statSync(path); return { bytes: stat.size, modifiedUtc: stat.mtime.toISOString() }; };
const report = {
  checkedAt: new Date().toISOString(), mode: 'static-package-audit-no-app-launch',
  checks: [], limitations: [
    'Static package audit; it does not run Electron or replace browser gameplay, keyboard, sound or visual testing.',
    'Exact-byte private-photo checks detect supplied originals; source/archive path checks complement them, not a general image-recognition privacy claim.',
    'Remote literals used solely as reference links, React error-documentation links or XML namespaces are not runtime downloads.',
  ],
};
const check = (name, passed, detail) => { report.checks.push({ name, passed, ...(detail === undefined ? {} : { detail }) }); };

function peInfo(bytes) {
  const mz = bytes.subarray(0, 2).toString('ascii') === 'MZ';
  const offset = bytes.length >= 64 ? bytes.readUInt32LE(0x3c) : 0;
  const pe = offset + 26 <= bytes.length && bytes.subarray(offset, offset + 4).equals(Buffer.from([80, 69, 0, 0]));
  const machine = pe ? bytes.readUInt16LE(offset + 4) : 0;
  return { mz, pe, machine: `0x${machine.toString(16)}`, architecture: machine === 0x8664 ? 'x64' : machine === 0x14c ? 'x86' : 'other', optionalHeaderMagic: pe ? bytes.readUInt16LE(offset + 24) : null };
}
function filesBelow(path) {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? filesBelow(join(path, entry.name)) : [join(path, entry.name)]);
}

try {
  const initial = Object.fromEntries([htmlPath, exePath, asarPath].map(path => [path, info(path)]));
  const htmlBytes = readFileSync(htmlPath);
  const html = htmlBytes.toString('utf8');
  const exe = readFileSync(exePath);
  report.html = { ...initial[htmlPath], sha256: sha256(htmlBytes) };
  report.portableExe = { ...initial[exePath], sha256: sha256(exe), pe: peInfo(exe) };
  check('Portable EXE has a valid PE header', report.portableExe.pe.mz && report.portableExe.pe.pe, report.portableExe.pe);

  const dataHashes = new Set();
  const mimeCounts = {};
  let embeddedCount = 0;
  for (const match of html.matchAll(/data:([^;,"'()\s]+);base64,([A-Za-z0-9+/=]+)/g)) {
    const bytes = Buffer.from(match[2], 'base64');
    dataHashes.add(sha256(bytes));
    mimeCounts[match[1]] = (mimeCounts[match[1]] ?? 0) + 1;
    embeddedCount++;
  }
  report.embedded = { dataUrls: embeddedCount, distinctPayloads: dataHashes.size, mimeCounts };
  const speechManifest = JSON.parse(readFileSync(join(root, 'src/speech/manifest.json'), 'utf8'));
  const spokenAssets = speechManifest.lines.map(line => ({ id: line.id, hash: sha256(readFileSync(join(root, 'src/speech/generated', line.file))) }));
  const barkAssets = filesBelow(join(root, 'src/speech/effects/duels')).filter(file => file.endsWith('.mp3')).map(file => ({ file: relative(root, file), hash: sha256(readFileSync(file)) }));
  report.audioAssets = { speechClips: spokenAssets.length, duelBarks: barkAssets.length, missing: [...spokenAssets, ...barkAssets].filter(asset => !dataHashes.has(asset.hash)) };
  check('All 112 speech clips and five duel barks are embedded byte-for-byte', spokenAssets.length === 112 && barkAssets.length === 5 && report.audioAssets.missing.length === 0, report.audioAssets);
  const webHashes = new Set(filesBelow(join(root, 'dist/assets')).map(file => sha256(readFileSync(file))));
  report.webAudioMissing = [...spokenAssets, ...barkAssets].filter(asset => !webHashes.has(asset.hash));
  check('Web build ships all 112 speech clips and five barks byte-for-byte', report.webAudioMissing.length === 0, report.webAudioMissing);
  const worldDir = join(root, 'src/assets/world');
  report.worldAssets = readdirSync(worldDir).filter(name => /\.(png|webp)$/i.test(name)).map(name => {
    const bytes = readFileSync(join(worldDir, name));
    const hash = sha256(bytes);
    return { name, bytes: bytes.length, sha256: hash, embedded: dataHashes.has(hash) };
  });
  check('All 27 shipped world images are embedded byte-for-byte', report.worldAssets.length === 27 && report.worldAssets.every(asset => asset.embedded), { count: report.worldAssets.length, missing: report.worldAssets.filter(asset => !asset.embedded).map(asset => asset.name) });

  const privateDir = resolve(root, '../DOG PEE POINT CLICK/new_asset_photo_grundlagen');
  const privateFiles = [...filesBelow(privateDir).filter(path => /\.(jpe?g|png|webp|heic)$/i.test(path)), ...['tessa.jpg', 'fufu.jpg'].map(name => join(root, 'src/assets', name)).filter(existsSync)];
  const privateMatches = privateFiles.filter(path => dataHashes.has(sha256(readFileSync(path))));
  report.privateReferenceCheck = { checkedFiles: privateFiles.length, exactByteMatches: privateMatches.map(path => relative(root, path)) };
  check('Supplied raw photo/reference files are not embedded', privateFiles.length > 0 && privateMatches.length === 0, report.privateReferenceCheck);

  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)];
  const shell = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '');
  const localOrInline = value => !value || value.startsWith('data:') || value.startsWith('#');
  const resources = [];
  for (const tag of shell.matchAll(/<(?:script|link|img|audio|video|source|iframe|embed|object)\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\b(src|href|poster|data)\s*=\s*["']([^"']*)["']/gi)) if (!localOrInline(attr[2])) resources.push({ type: 'html', value: attr[2] });
  }
  for (const script of scripts) {
    const src = script[1].match(/\bsrc\s*=\s*["']([^"']*)["']/i)?.[1];
    if (src && !localOrInline(src)) resources.push({ type: 'script', value: src });
  }
  for (const style of styles) for (const url of style[1].matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/gi)) if (!localOrInline(url[1])) resources.push({ type: 'css', value: url[1] });
  check('Single HTML needs no separate script/style/image/media file', resources.length === 0, resources);
  check('Single HTML contains its application script and stylesheet', scripts.some(script => script[2].length > 10000) && styles.some(style => style[1].length > 1000));

  const remoteLiterals = [...new Set(html.match(/https?:[^\s"<>`]+/g) ?? [])];
  const inertUrls = new Set(['https://reactjs.org/docs/error-decoder.html?invariant=', 'http://www.w3.org/1999/xlink', 'http://www.w3.org/XML/1998/namespace', 'http://www.w3.org/2000/svg', 'http://www.w3.org/1998/Math/MathML', 'http://www.w3.org/1999/xhtml']);
  // Exact learning-source hyperlinks are opened only by the reader; media remains local.
  const referenceLinks = new Set(['https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning', 'https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning', 'https://avsab.org/resources/position-statements/']);
  report.remoteLiterals = remoteLiterals;
  report.referenceLinks = remoteLiterals.filter(url => referenceLinks.has(url));
  check('No remote asset/provider URL beyond exact documentation hyperlinks', remoteLiterals.every(url => inertUrls.has(url) || referenceLinks.has(url)), remoteLiterals.filter(url => !inertUrls.has(url) && !referenceLinks.has(url)));
  check('No reference-photo or originals-archive path in bundled HTML', !/new_asset_photo_grundlagen|iCloud Photos|assets[\\/]world[\\/]originals|cloudfront\.net|higgsfield\.ai|api\.elevenlabs/i.test(html));

  const archiveFiles = asar.listPackage(asarPath);
  const packagedHtml = asar.extractFile(asarPath, 'dist-single/index.html');
  report.asar = { ...initial[asarPath], entries: archiveFiles.length, packagedHtmlSha256: sha256(packagedHtml), topLevel: [...new Set(archiveFiles.map(path => path.replace(/^[/\\]/, '').split(/[/\\]/)[0]))] };
  check('ASAR embeds the exact current single HTML', packagedHtml.equals(htmlBytes));
  const unwanted = archiveFiles.filter(path => /originals|iCloud|new_asset_photo|[/\\](?:src|raw|masters|auditions)[/\\]|[/\\]\.env|[/\\]\.git|[/\\]\.claude/i.test(path));
  check('ASAR excludes source/reference/archive/secret folders', unwanted.length === 0, unwanted);
  const packagedMain = asar.extractFile(asarPath, 'electron/main.cjs').toString('utf8');
  check('Electron loads the packaged local HTML with isolation', packagedMain.includes('win.loadFile(') && packagedMain.includes("'dist-single', 'index.html'") && packagedMain.includes('contextIsolation: true') && packagedMain.includes('nodeIntegration: false') && packagedMain.includes('sandbox: true'));

  const payload = execFileSync(sevenZip, ['x', '-so', '-bd', exePath, 'resources/app.asar'], { maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'], timeout: 55000 });
  const localAsar = readFileSync(asarPath);
  report.portablePayload = { bytes: payload.length, sha256: sha256(payload), unpackedAsarSha256: sha256(localAsar), containsCurrentHtmlBytes: payload.includes(htmlBytes) };
  check('Portable EXE contains the exact current ASAR payload', payload.equals(localAsar), { bytes: payload.length });
  check('Portable EXE contains the exact current single HTML', payload.includes(htmlBytes));
  const gameExe = join(root, 'release/win-unpacked/Tessa und Fufu.exe');
  if (existsSync(gameExe)) {
    report.electronPe = peInfo(readFileSync(gameExe));
    check('Packaged Electron application is x64', report.electronPe.pe && report.electronPe.architecture === 'x64');
  }
  check('Build artifacts stayed unchanged throughout inspection', Object.entries(initial).every(([path, before]) => { const after = info(path); return before.bytes === after.bytes && before.modifiedUtc === after.modifiedUtc; }));
  report.buildMetadata = {
    branch: execFileSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' }).trim(),
    head: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
    workingTreeDirty: execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' }).trim().length > 0,
    electronVersion: JSON.parse(readFileSync(join(root, 'node_modules/electron/package.json'), 'utf8')).version,
    viteVersion: JSON.parse(readFileSync(join(root, 'node_modules/vite/package.json'), 'utf8')).version,
    asarVersion: JSON.parse(readFileSync(join(root, 'node_modules/@electron/asar/package.json'), 'utf8')).version,
  };
} catch (error) {
  check('All requested artifacts could be inspected', false, String(error.message ?? error).slice(0, 500));
}
report.passed = report.checks.length > 0 && report.checks.every(item => item.passed);
mkdirSync(join(root, 'tmp/qa'), { recursive: true });
writeFileSync(join(root, 'tmp/qa/package-audit.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ passed: report.passed, checks: report.checks.length, failures: report.checks.filter(item => !item.passed), htmlBytes: report.html?.bytes, exeBytes: report.portableExe?.bytes, worldImages: report.worldAssets?.length, embeddedPayloads: report.embedded?.distinctPayloads, report: 'tmp/qa/package-audit.json' }, null, 2));
if (!report.passed) process.exitCode = 1;
