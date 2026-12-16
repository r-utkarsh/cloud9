import { parseCsv } from './csv.ts';
import { championKey } from './rules.ts';
import type { DraftKind, SeriesDrafts, Side } from './types.ts';

/**
 * Independent draft record (e.g. Leaguepedia pick/ban history), one row per action:
 * `game,slot,side,kind,champion,team`. Slot is the 1-based position in the draft.
 */
export interface ReferenceAction {
  gameNumber: number;
  slot: number;
  side: Side;
  kind: DraftKind;
  champion: string;
  team: string;
}

export function parseReference(text: string): ReferenceAction[] {
  return parseCsv(text).map((r, i) => {
    const side = r.side?.toLowerCase();
    const kind = r.kind?.toLowerCase();
    if ((side !== 'blue' && side !== 'red') || (kind !== 'pick' && kind !== 'ban')) {
      throw new Error(`reference row ${i + 2}: expected side blue|red and kind pick|ban`);
    }
    return { gameNumber: Number(r.game), slot: Number(r.slot), side, kind, champion: r.champion, team: r.team ?? '' };
  });
}

export interface ReferenceComparison {
  gamesCompared: number[];
  compared: number;
  matched: number;
  discrepancies: string[];
  blueTeamMatches: number;
}

const looseTeam = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Compares the reconstructed drafts with the reference for the given games: each slot's acting side
 * (from metadata), action kind and champion; and the blue-side team name (loose match).
 */
export function compareWithReference(series: SeriesDrafts, reference: ReferenceAction[], gameNumbers: number[]): ReferenceComparison {
  const discrepancies: string[] = [];
  let compared = 0;
  let matched = 0;
  let blueTeamMatches = 0;
  const gamesCompared: number[] = [];
  for (const n of gameNumbers) {
    const game = series.games.find((g) => g.gameNumber === n);
    const ref = reference.filter((r) => r.gameNumber === n).sort((a, b) => a.slot - b.slot);
    if (!game || ref.length === 0) {
      discrepancies.push(`G${n}: ${!game ? 'no reconstructed draft' : 'no reference rows'}`);
      continue;
    }
    gamesCompared.push(n);
    const blue = game.teams.find((t) => t.side === 'blue');
    const refBlue = ref.find((r) => r.side === 'blue')?.team ?? '';
    if (blue && refBlue && (looseTeam(blue.name).includes(looseTeam(refBlue)) || looseTeam(refBlue).includes(looseTeam(blue.name)))) {
      blueTeamMatches++;
    } else {
      discrepancies.push(`G${n}: blue side is ${blue?.name ?? '?'} in metadata, ${refBlue || '?'} in reference`);
    }
    const slots = Math.max(ref.length, game.actions.length);
    for (let s = 1; s <= slots; s++) {
      compared++;
      const a = game.actions.find((x) => x.slot === s);
      const r = ref.find((x) => x.slot === s);
      if (!a || !r) {
        discrepancies.push(`G${n} slot ${s}: ${!a ? 'missing in reconstruction' : 'missing in reference'}`);
        continue;
      }
      if (a.metaSide === r.side && a.kind === r.kind && championKey(a.champion) === championKey(r.champion)) {
        matched++;
      } else {
        discrepancies.push(`G${n} slot ${s}: reconstructed ${a.metaSide ?? '?'} ${a.kind} ${a.champion}, reference ${r.side} ${r.kind} ${r.champion}`);
      }
    }
  }
  return { gamesCompared, compared, matched, discrepancies, blueTeamMatches };
}
