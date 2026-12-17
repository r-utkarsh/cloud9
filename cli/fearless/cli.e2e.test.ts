/**
 * End-to-end CLI tests on an invented GRID-shaped dataset written to a temp directory.
 * Game 3 carries a distinctive champion ("Leakmarker"), a roster row for it, reference rows for it,
 * and an action by an unknown team (T-GHOST) that would raise an `unknown-team` error if parsed. After
 * Game 3 a stray draft action with no game start produces a feed-level `orphan-draft` warning, which the
 * earlier display-only blind filter still printed.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { toCsvLine } from './csv.ts';
import { championKey } from './rules.ts';
import { championsForGame, FOXES, OWLS, STANDARD_ORDER } from './test-fixtures.ts';

const CLI = fileURLToPath(new URL('../fearless-cli.ts', import.meta.url));
const MARKER = 'Leakmarker';
const OWL_PLAYERS = ['Wren', 'Tor', 'Mira', 'Ash', 'Bay'];
const FOX_PLAYERS = ['Kade', 'Lux', 'Moe', 'Nia', 'Oz'];
const EXTRA = ['Saffron', 'Tundra', 'Quince'];

interface Game { n: number; id: string; blue: typeof OWLS; red: typeof OWLS; champions: string[] }

const games: Game[] = [1, 2, 3].map((n) => {
  const champions = championsForGame(n);
  if (n === 3) champions[6] = MARKER;
  return { n, id: `G-${n}`, blue: n % 2 ? OWLS : FOXES, red: n % 2 ? FOXES : OWLS, champions };
});

let dir = '';

function writeDataset(root: string) {
  fs.mkdirSync(path.join(root, 'lol'), { recursive: true });
  fs.mkdirSync(path.join(root, 'meta'), { recursive: true });
  const csv = (rows: (string | number)[][]) => `${rows.map(toCsvLine).join('\n')}\n`;
  fs.writeFileSync(path.join(root, 'lol', 'series.csv'), csv([
    ['series_id', 'event', 'stage', 'scheduled_start', 'teams', 'file'],
    ['S-1', 'Invented Cup', 'Final', '2030-01-01T10:00:00Z', `${OWLS.name} vs ${FOXES.name}`, 'lol/events_S-1.jsonl.zst'],
  ]));
  fs.writeFileSync(path.join(root, 'meta', 'games.csv'), csv([
    ['title', 'series_id', 'game_id', 'game_number', 'patch', 'started_at', 'finished', 'session_valid', 'session', 'winner_team_id', 'team1_id', 'team1_name', 'team1_side', 'team2_id', 'team2_name', 'team2_side'],
    ...games.map((g) => ['lol', 'S-1', g.id, g.n, '99.1', `2030-01-0${g.n}T11:00:00Z`, 'true', 'true', 1, g.blue.id, OWLS.id, OWLS.name, g.blue === OWLS ? 'blue' : 'red', FOXES.id, FOXES.name, g.blue === FOXES ? 'blue' : 'red']),
  ]));
  const rosterRows: (string | number)[][] = [['title', 'series_id', 'game_id', 'game_number', 'team_id', 'team_name', 'player_id', 'player_name', 'character_name', 'session']];
  for (const g of games) {
    for (const team of [OWLS, FOXES]) {
      const names = team === OWLS ? OWL_PLAYERS : FOX_PLAYERS;
      const picks = g.champions.filter((_, i) => STANDARD_ORDER[i][1] === 'pick' && (STANDARD_ORDER[i][0] === 'blue') === (g.blue === team));
      picks.forEach((c, i) => rosterRows.push(['lol', 'S-1', g.id, g.n, team.id, team.name, `P-${names[i]}`, names[i], c, 1]));
    }
  }
  fs.writeFileSync(path.join(root, 'meta', 'rosters.csv'), csv(rosterRows));
  const allChampions = [...new Set([...games.flatMap((g) => g.champions), ...EXTRA])];
  fs.writeFileSync(path.join(root, 'meta', 'characters.csv'), csv([
    ['title', 'character_id', 'name', 'games_played'],
    ...allChampions.map((c) => ['lol', `C-${championKey(c)}`, c, 1]),
  ]));

  const envelopes: string[] = [];
  let seq = 0;
  const push = (event: object) => envelopes.push(JSON.stringify({ occurredAt: `2030-01-01T00:00:${String(seq % 60).padStart(2, '0')}Z`, sequenceNumber: ++seq, events: [event] }));
  push({ id: 'feed-start', type: 'grid-started-feed' });
  for (const g of games) {
    g.champions.forEach((c, i) => {
      const [side, kind] = STANDARD_ORDER[i];
      const team = side === 'blue' ? g.blue : g.red;
      const actorId = g.n === 3 && i === 1 ? 'T-GHOST' : team.id;
      push({
        id: `${g.id}-a${i + 1}`,
        type: kind === 'pick' ? 'team-picked-character' : 'team-banned-character',
        actor: { id: actorId, state: { name: team.name, side } },
        target: { id: `C-${championKey(c)}`, state: { name: c } },
        seriesStateDelta: { games: [{ id: g.id, draftActions: [{ sequenceNumber: i + 1 }] }] },
      });
    });
    const boundary = (type: string, actorId = 'SERIES') => push({ id: `${g.id}-${type}`, type, actor: { id: actorId }, target: { id: g.id }, seriesStateDelta: { games: [{ id: g.id }] } });
    boundary('series-started-game');
    boundary('team-won-game', g.blue.id);
    boundary('series-ended-game');
  }
  push({
    id: 'stray-a1',
    type: 'team-banned-character',
    actor: { id: OWLS.id, state: { name: OWLS.name, side: 'blue' } },
    target: { id: `C-${championKey(MARKER)}x`, state: { name: `${MARKER}Stray` } },
    seriesStateDelta: { games: [{ id: 'G-4', draftActions: [{ sequenceNumber: 1 }] }] },
  });
  fs.writeFileSync(path.join(root, 'lol', 'events_S-1.jsonl.zst'), zlib.zstdCompressSync(Buffer.from(`${envelopes.join('\n')}\n`)));

  const refRows: (string | number)[][] = [['game', 'slot', 'side', 'kind', 'champion', 'team', 'match']];
  for (const g of games) {
    g.champions.forEach((c, i) => {
      const [side, kind] = STANDARD_ORDER[i];
      refRows.push([g.n, i + 1, side, kind, c, (side === 'blue' ? g.blue : g.red).name, 'Invented Cup_Final_1']);
    });
  }
  fs.writeFileSync(path.join(root, 'reference.csv'), csv(refRows));
  // Bad reference files: a duplicated Game 3 row, an invalid Game 3 row (bad side, other match id),
  // and a duplicated Game 2 row (visible in blind mode).
  const g3Row = refRows.find((r) => r[0] === 3 && r[1] === 7)!;
  fs.writeFileSync(path.join(root, 'ref-dup-g3.csv'), csv([...refRows, g3Row]));
  fs.writeFileSync(path.join(root, 'ref-bad-g3.csv'), csv([...refRows.filter((r) => r !== g3Row), [3, 7, 'purple', 'pick', MARKER, OWLS.name, 'Other Cup_1']]));
  fs.writeFileSync(path.join(root, 'ref-dup-g2.csv'), csv([...refRows, refRows.find((r) => r[0] === 2 && r[1] === 5)!]));
}

function run(args: string[]) {
  const r = spawnSync(process.execPath, [CLI, ...args, '--data', dir], { cwd: dir, encoding: 'utf8' });
  return { code: r.status, out: `${r.stdout}\n${r.stderr}` };
}

const PLANS = ['--plan', 'A;Engage;Wren/support/Saffron,Tor/top/Tundra', '--plan', 'B;Skirmish;Mira/mid/Tundra,Ash/bot/Quince'];

describe('CLI end to end on an invented dataset', () => {
  before(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fearless-e2e-'));
    writeDataset(dir);
  });
  after(() => fs.rmSync(dir, { recursive: true, force: true }));

  it('control: without --blind the Game 3 marker and the Game 3 error are visible', () => {
    const r = run(['inspect', '--series', 'S-1', '--team', OWLS.name, '--reference', 'reference.csv']);
    assert.equal(r.code, 0, r.out);
    assert.ok(r.out.includes(MARKER), 'marker champion shown');
    assert.ok(r.out.includes('unknown-team'), 'Game 3 parse error shown');
    assert.ok(r.out.includes('orphan-draft'), 'feed-level diagnostic after Game 3 shown');
  });

  it('inspect --blind never parses or reports Game 3 feed, roster or reference data', () => {
    const r = run(['inspect', '--series', 'S-1', '--team', OWLS.name, '--blind', '--reference', 'reference.csv']);
    assert.equal(r.code, 0, r.out);
    assert.ok(!r.out.includes(MARKER), 'no Game 3 champion');
    assert.ok(!r.out.includes('T-GHOST') && !r.out.includes('unknown-team') && !r.out.includes('orphan-draft'), 'no Game 3+ diagnostics');
    assert.ok(!r.out.includes('G-3'), 'no Game 3 id from feed, metadata or diagnostics');
    assert.match(r.out, /feed reading stopped after Game 2 series-ended-game/);
    assert.match(r.out, /40\/40 actions match/);
    assert.match(r.out, /Game 3 sides \(metadata only; target feed not read\): Harbor Owls=/);
  });

  it('compare --blind evaluates availability without reading Game 3', () => {
    const r = run(['compare', '--series', 'S-1', '--team', OWLS.name, '--blind', '--reference', 'reference.csv', '--edit', 'G1:7=saffron', ...PLANS]);
    assert.equal(r.code, 0, r.out);
    assert.ok(!r.out.includes(MARKER) && !r.out.includes('unknown-team') && !r.out.includes('orphan-draft') && !r.out.includes('G-3'), r.out);
    assert.match(r.out, /Not evaluated: blind mode/);
    assert.match(r.out, /normalized input: saffron -> Saffron/);
    assert.match(r.out, /historical: AVAILABLE {3}edited: BLOCKED/);
    assert.match(r.out, /Only Game 3 metadata sides are shown/);
  });

  it('blind mode ignores duplicate or invalid Game 3 reference rows; full mode still rejects them', () => {
    for (const file of ['ref-dup-g3.csv', 'ref-bad-g3.csv']) {
      for (const cmd of [['inspect'], ['compare', '--edit', 'G1:7=Saffron', ...PLANS]]) {
        const blind = run([...cmd, '--series', 'S-1', '--team', OWLS.name, '--blind', '--reference', file]);
        assert.equal(blind.code, 0, `${file} ${cmd[0]}: ${blind.out}`);
        assert.match(blind.out, /40\/40 actions match on side, kind and champion for G1, G2;/);
        assert.ok(!/game 3 slot|purple|Other Cup|MISMATCH|duplicate rows|reference row \d/i.test(blind.out), `${file}: no hidden-row leak: ${blind.out}`);
        assert.ok(!blind.out.includes(MARKER), `${file}: no marker`);
      }
      const full = run(['inspect', '--series', 'S-1', '--team', OWLS.name, '--reference', file]);
      assert.equal(full.code, 1, full.out);
      assert.match(full.out, file === 'ref-dup-g3.csv' ? /duplicate rows for game 3 slot 7/ : /expected side blue\|red/);
    }
  });

  it('blind mode still rejects a bad reference row in a visible game', () => {
    const r = run(['inspect', '--series', 'S-1', '--team', OWLS.name, '--blind', '--reference', 'ref-dup-g2.csv']);
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /duplicate rows for game 2 slot 5/);
  });

  it('rejects an unknown champion in --plan or --edit before any evaluation', () => {
    const typo = run(['compare', '--series', 'S-1', '--team', OWLS.name, '--edit', 'G1:7=Saffrn', ...PLANS]);
    assert.equal(typo.code, 1);
    assert.match(typo.out, /"Saffrn" is not in the dataset-observed champion list.*did you mean Saffron/);
    const invented = run(['compare', '--series', 'S-1', '--team', OWLS.name, '--edit', 'G1:7=Saffron', '--plan', 'A;x;Wren/support/Zorblax,Tor/top/Tundra', PLANS[2], PLANS[3]]);
    assert.equal(invented.code, 1);
    assert.match(invented.out, /plan A \(Wren\): "Zorblax" is not in/);
  });
});
