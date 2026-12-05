// Rendert ein Reel aus einer JSON-Datei.
// Aufruf:  node scripts/render.mjs ../content/reels/<datei>.json [--stills] [--nur-stills] [--nur-cover]
// Ergebnis: out/<dateiname>.mp4 + out/<dateiname>-cover.jpg (Vorschaubild, immer)
//           (mit --stills zusätzlich ein Bild pro Szene als PNG; --nur-cover rendert nur das Vorschaubild)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync, existsSync, renameSync } from 'node:fs';
import { basename, resolve } from 'node:path';

const [, , file, ...flags] = process.argv;
if (!file) {
  console.error('Bitte JSON-Datei angeben.');
  process.exit(1);
}
const data = JSON.parse(readFileSync(resolve(file), 'utf8'));
const name = basename(file, '.json');
mkdirSync('out', { recursive: true });
const propsFile = resolve('out', `${name}.props.json`);
writeFileSync(propsFile, JSON.stringify(data));

// Effektive Szenendauer wie in src/types.ts (dauerVon): Lesetempo von dort übernehmen
const typesSrc = readFileSync(resolve('src/types.ts'), 'utf8');
const LESETEMPO = Number(typesSrc.match(/LESETEMPO = ([\d.]+)/)[1]);
const PUFFER = Number(typesSrc.match(/PUFFER = ([\d.]+)/)[1]);
const W = (t) => (t ? t.split(/\s+/).filter(Boolean).length : 0);
const txt = (s) =>
  s.typ === 'hook' ? [s.frage, s.stempel, s.nachsatz]
  : s.typ === 'liste' ? [...s.punkte, s.fazit]
  : s.typ === 'statement' ? [s.text]
  : s.typ === 'karten' ? [s.titel, s.titelAkzent, ...s.karten.flatMap((k) => [k.frage, k.antwort])]
  : [];
const dauerVon = (s) =>
  s.typ === 'ende' ? Math.max(s.dauer, 4)
  : Math.max(s.dauer, Math.round((PUFFER + txt(s).reduce((n, t) => n + W(t), 0) / LESETEMPO) * 10) / 10);

const run = (args) => execFileSync('npx', ['remotion', ...args], { stdio: 'inherit' });

run(['still', 'src/index.ts', 'Cover', `out/${name}-cover.jpg`, '--image-format=jpeg', '--jpeg-quality=90', `--props=${propsFile}`]);
if (flags.includes('--nur-cover')) {
  console.log(`\nFertig: out/${name}-cover.jpg`);
  process.exit(0);
}

if (flags.includes('--stills')) {
  let t = 0;
  data.szenen.forEach((s, i) => {
    const d = dauerVon(s);
    const frame = Math.round((t + d * 0.85) * 30);
    run(['still', 'src/index.ts', 'Reel', `out/${name}-s${i + 1}.png`, `--frame=${frame}`, '--scale=0.5', `--props=${propsFile}`]);
    t += d;
  });
}
if (!flags.includes('--nur-stills')) run(['render', 'src/index.ts', 'Reel', `out/${name}.mp4`, '--codec=h264', '--crf=18', `--props=${propsFile}`]);
const gesamt = data.szenen.reduce((n, s) => n + dauerVon(s), 0);

// ---------- Musik ----------
// Legt public/musik/musik.json als Untermalung unter das Video. Der Track wird taktgenau verlängert
// (ein Schnitt auf einer Taktgrenze), damit sein Schluss-Hit auf der Endkarte landet. --ohne-musik schaltet ab.
const musikCfg = 'public/musik/musik.json';
if (!flags.includes('--nur-stills') && !flags.includes('--ohne-musik') && existsSync(musikCfg)) {
  const m = JSON.parse(readFileSync(musikCfg, 'utf8'));
  const L = data.szenen.reduce((n, s) => n + Math.round(dauerVon(s) * 30), 0) / 30;
  let best = null;
  for (let k = 0; k <= 6; k++) {
    const voll = m.laenge + k * m.takt;
    const trim = Math.min(Math.max(voll - (L - m.minNachlauf), 0), m.ersterSchlag);
    const nachlauf = L - (voll - trim);
    if (nachlauf >= m.minNachlauf - 1e-6 && (!best || nachlauf < best.nachlauf)) best = { k, trim, nachlauf };
  }
  const b0 = m.ersterSchlag + m.schnittTakt * m.takt;
  const aEnde = b0 + best.k * m.takt;
  const filter = best.k === 0
    ? `[1:a]atrim=${best.trim},asetpts=PTS-STARTPTS,volume=${m.lautstaerke},apad,atrim=0:${L}[m]`
    : `[1:a]atrim=${best.trim}:${aEnde},asetpts=PTS-STARTPTS[a];[1:a]atrim=${b0},asetpts=PTS-STARTPTS[b];` +
      `[a][b]acrossfade=d=0.03,volume=${m.lautstaerke},apad,atrim=0:${L}[m]`;
  const roh = `out/${name}.ohne-musik.mp4`;
  renameSync(`out/${name}.mp4`, roh);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', roh, '-i', m.datei, '-filter_complex', filter,
    '-map', '0:v', '-map', '[m]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', `out/${name}.mp4`], { stdio: 'inherit' });
  console.log(`Musik: ${m.titel} – ${best.k} Takt(e) verlängert, Schluss-Hit ca. ${(L - best.nachlauf - 0.8).toFixed(1)} s, Video ${L.toFixed(2)} s`);
}
console.log(`\nFertig: out/${name}${flags.includes('--nur-stills') ? ' (nur Szenenbilder)' : '.mp4'} – Länge ${gesamt.toFixed(1)} s`);
