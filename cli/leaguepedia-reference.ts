/**
 * Writes an independent pick/ban reference CSV for one day's matches of a team from Leaguepedia's
 * public Cargo tables (PicksAndBansS7 joined to ScoreboardGames). Output goes to a git-ignored path.
 * Champions are not printed, so a pre-registered target game can stay unseen until the comparison.
 *
 *   node cli/leaguepedia-reference.ts --date 2025-06-15 --team Cloud9 --out local-data/references/2796222.csv
 *
 * Leaguepedia stores each team's bans and picks in order; interleaving them into slots 1-20 uses
 * the standard tournament draft order (B1 R1 B2 R2 B3 R3 / B R R B B R / R4 B4 R5 B5 / R B B R).
 */
import fs from 'node:fs';
import path from 'node:path';
import { toCsvLine } from './fearless/csv.ts';

const SLOT_FIELDS: [string, 'blue' | 'red', 'ban' | 'pick'][] = [
  ['Team1Ban1', 'blue', 'ban'], ['Team2Ban1', 'red', 'ban'], ['Team1Ban2', 'blue', 'ban'],
  ['Team2Ban2', 'red', 'ban'], ['Team1Ban3', 'blue', 'ban'], ['Team2Ban3', 'red', 'ban'],
  ['Team1Pick1', 'blue', 'pick'], ['Team2Pick1', 'red', 'pick'], ['Team2Pick2', 'red', 'pick'],
  ['Team1Pick2', 'blue', 'pick'], ['Team1Pick3', 'blue', 'pick'], ['Team2Pick3', 'red', 'pick'],
  ['Team2Ban4', 'red', 'ban'], ['Team1Ban4', 'blue', 'ban'], ['Team2Ban5', 'red', 'ban'],
  ['Team1Ban5', 'blue', 'ban'], ['Team2Pick4', 'red', 'pick'], ['Team1Pick4', 'blue', 'pick'],
  ['Team1Pick5', 'blue', 'pick'], ['Team2Pick5', 'red', 'pick'],
];

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const date = arg('date');
  const team = arg('team');
  const out = arg('out');
  if (!date || !team || !out || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error('usage: node cli/leaguepedia-reference.ts --date YYYY-MM-DD --team <name fragment> --out <file.csv>');
    process.exit(1);
  }
  const next = new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
  const fields = [...SLOT_FIELDS.map(([f]) => `PB.${f}`), 'PB.Team1', 'PB.Team2', 'PB.GameId', 'SG.DateTime_UTC=DT', 'SG.N_GameInMatch=GN', 'SG.OverviewPage=OP'];
  const safeTeam = team.replace(/["\\]/g, '');
  const where = `SG.DateTime_UTC >= "${date}" AND SG.DateTime_UTC < "${next}" AND (PB.Team1 LIKE "%${safeTeam}%" OR PB.Team2 LIKE "%${safeTeam}%")`;
  const url = new URL('https://lol.fandom.com/api.php');
  url.search = new URLSearchParams({
    action: 'cargoquery',
    format: 'json',
    limit: '50',
    tables: 'PicksAndBansS7=PB,ScoreboardGames=SG',
    join_on: 'PB.GameId=SG.GameId',
    fields: fields.join(','),
    where,
  }).toString();
  const res = await fetch(url, { headers: { 'User-Agent': 'fearless-ledger-prototype/0.1 (hackathon research)' } });
  if (!res.ok) throw new Error(`Leaguepedia returned HTTP ${res.status}`);
  const body = (await res.json()) as { cargoquery?: { title: Record<string, string> }[]; error?: unknown };
  if (!body.cargoquery) throw new Error(`Leaguepedia error: ${JSON.stringify(body.error)}`);
  const games = body.cargoquery.map((r) => r.title).sort((a, b) => Number(a.GN) - Number(b.GN));
  const lines = [toCsvLine(['game', 'slot', 'side', 'kind', 'champion', 'team'])];
  for (const g of games) {
    SLOT_FIELDS.forEach(([field, side, kind], i) => {
      lines.push(toCsvLine([g.GN, i + 1, side, kind, g[field] ?? '', side === 'blue' ? g.Team1 : g.Team2]));
    });
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `${lines.join('\n')}\n`);
  console.log(`wrote ${games.length} game(s) (${games.map((g) => `G${g.GN}`).join(', ')}) from ${[...new Set(games.map((g) => g.OP))].join('; ')} to ${out}`);
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
