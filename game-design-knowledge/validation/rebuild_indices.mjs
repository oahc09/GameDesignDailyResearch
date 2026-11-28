// Rebuild indices/cases.jsonl, mechanics.jsonl, patterns.jsonl from entity files
import fs from 'fs';
import path from 'path';

function collect(dir) {
  const out = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(dir, f), 'utf8');
    const fm = text.match(/^---\s*\n([\s\S]*?)\n---/);
    if (!fm) continue;
    const idMatch = fm[1].match(/^id:\s*(\S+)/m);
    if (!idMatch) continue;
    const id = idMatch[1];
    const titleMatch = fm[1].match(/^title:\s*["](.+?)["]/m);
    const genresMatch = fm[1].match(/^genres:\s*\[(.+?)\]/m);
    const yearMatch = fm[1].match(/^release_year:\s*(\d+)/m);
    const vsMatch = fm[1].match(/^verification_status:\s*(\S+)/m);
    const confMatch = fm[1].match(/^confidence:\s*(\S+)/m);
    out[id] = {
      id,
      title: titleMatch ? titleMatch[1] : id,
      genres: genresMatch ? genresMatch[1].split(',').map(s => s.trim().replace(/["]/g, '')).filter(Boolean) : [],
      release_year: yearMatch ? parseInt(yearMatch[1]) : null,
      verification_status: vsMatch ? vsMatch[1] : 'source_reviewed',
      confidence: confMatch ? confMatch[1] : 'verified',
      path: dir.replace(/\\/g, '/') + '/' + f
    };
  }
  return out;
}

const cases = collect('cases');
const mechs = collect('mechanics');
const pats = collect('patterns');

function writeIdx(file, entries) {
  fs.writeFileSync(file, entries.map(e => typeof e === "string" ? e : JSON.stringify(e)).join('\n') + '\n');
  console.log(file + ': ' + entries.length + ' entries');
}

writeIdx('indices/cases.jsonl', Object.keys(cases).sort().map(id => ({
  id, title: cases[id].title, genres: cases[id].genres, subgenre_tags: [],
  release_year: cases[id].release_year, quality_score: null,
  verification_status: cases[id].verification_status, confidence: cases[id].confidence,
  path: cases[id].path, created_at: '2026-11-21', updated_at: '2026-11-21'
})));

writeIdx('indices/mechanics.jsonl', Object.keys(mechs).sort().map(id => ({
  id, name: mechs[id].title || id, category: '', related_case_ids: [],
  confidence: 'verified', path: mechs[id].path,
  created_at: '2026-11-21', updated_at: '2026-11-21'
})));

writeIdx('indices/patterns.jsonl', Object.keys(pats).sort().map(id => ({
  id, name: pats[id].title || id, related_case_ids: [],
  confidence: 'source_reviewed', path: pats[id].path,
  created_at: '2026-11-21', updated_at: '2026-11-21'
})));

console.log('cases=' + Object.keys(cases).length + ' mechs=' + Object.keys(mechs).length + ' pats=' + Object.keys(pats).length);
