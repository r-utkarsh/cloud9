import { championKey } from './rules.ts';
import type { GameMeta, RosterRow } from './types.ts';

export interface ChampionCount {
  champion: string;
  count: number;
  /** Start time (ISO) of the latest counted game on this champion. */
  lastPlayedAt?: string;
  /** Patch of that latest game. */
  lastPatch?: string;
}

export interface PlayerHistory {
  playerId: string;
  player: string;
  teamId: string;
  /** Distinct finished, valid games before the cutoff in which the player appears. */
  games: number;
  champions: Map<string, ChampionCount>;
}

export interface PlayerRef {
  playerId: string;
  player: string;
  teamId: string;
}

/**
 * Counts which champions each player used in finished, session-valid games that started before
 * `before` (ISO timestamp). Rosters carry no role column, so these are player-champion counts,
 * not role counts.
 */
export function buildPlayerHistories(
  rosters: RosterRow[],
  games: GameMeta[],
  options: { before: string; players: PlayerRef[] },
): Map<string, PlayerHistory> {
  const eligible = new Map(
    games.filter((g) => g.finished && g.sessionValid && g.startedAt < options.before).map((g) => [g.gameId, g]),
  );
  const result = new Map<string, PlayerHistory>();
  for (const p of options.players) {
    result.set(p.playerId, { ...p, games: 0, champions: new Map() });
  }
  const seen = new Set<string>();
  for (const r of rosters) {
    const h = result.get(r.playerId);
    if (!h || !eligible.has(r.gameId)) continue;
    const dedupe = `${r.playerId}|${r.gameId}`;
    if (seen.has(dedupe)) continue;
    seen.add(dedupe);
    h.games++;
    const key = championKey(r.champion);
    const c: ChampionCount = h.champions.get(key) ?? { champion: r.champion, count: 0 };
    c.count++;
    const game = eligible.get(r.gameId)!;
    if (!c.lastPlayedAt || game.startedAt > c.lastPlayedAt) {
      c.lastPlayedAt = game.startedAt;
      c.lastPatch = game.patch || undefined;
    }
    h.champions.set(key, c);
  }
  return result;
}

/** Player names in rosters can carry stray whitespace (e.g. "Loki "); compare on a trimmed, case-folded key. */
export function playerKey(name: string): string {
  return name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function championCount(history: PlayerHistory | undefined, champion: string): number {
  return history?.champions.get(championKey(champion))?.count ?? 0;
}

export function topChampions(history: PlayerHistory, limit: number): ChampionCount[] {
  return [...history.champions.values()].sort((a, b) => b.count - a.count || a.champion.localeCompare(b.champion)).slice(0, limit);
}
