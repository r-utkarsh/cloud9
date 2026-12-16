import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import zlib from 'node:zlib';
import { parseCsv } from './csv.ts';
import type { FeedEvent, GameMeta, RosterRow, Side } from './types.ts';

/**
 * Reads GRID data in place from STL_DATA_DIR. Nothing is copied or cached into the project.
 */

const KEEP_TYPES = new Set([
  'grid-started-feed',
  'team-picked-character',
  'team-banned-character',
  'team-!picked-character',
  'team-!banned-character',
  'series-started-game',
  'series-!started-game',
  'team-won-game',
  'series-ended-game',
]);

export function resolveDataDir(flag?: string): string {
  const dir = flag ?? process.env.STL_DATA_DIR ?? path.resolve('..', 'stl-hackathon-2026-grid-starter');
  if (!fs.existsSync(path.join(dir, 'lol', 'series.csv'))) {
    throw new Error(`GRID data not found at ${dir}. Set STL_DATA_DIR or pass --data <path>.`);
  }
  return dir;
}

export interface SeriesIndexRow {
  seriesId: string;
  event: string;
  stage: string;
  scheduledStart: string;
  teams: string;
  file: string;
}

const readCsv = (dir: string, rel: string) => parseCsv(fs.readFileSync(path.join(dir, rel), 'utf8'));
const truthy = (v: string | undefined) => /^(true|1)$/i.test(v ?? '');
const side = (v: string | undefined): Side | undefined => (v === 'blue' || v === 'red' ? v : undefined);

export function loadSeriesIndex(dir: string): SeriesIndexRow[] {
  return readCsv(dir, 'lol/series.csv').map((r) => ({
    seriesId: r.series_id,
    event: r.event,
    stage: r.stage,
    scheduledStart: r.scheduled_start,
    teams: r.teams,
    file: r.file,
  }));
}

export function loadGames(dir: string): GameMeta[] {
  return readCsv(dir, 'meta/games.csv')
    .filter((r) => r.title === 'lol')
    .map((r) => ({
      seriesId: r.series_id,
      gameId: r.game_id,
      gameNumber: Number(r.game_number),
      patch: r.patch,
      startedAt: r.started_at,
      finished: truthy(r.finished),
      sessionValid: truthy(r.session_valid),
      session: Number(r.session || '1'),
      winnerTeamId: r.winner_team_id,
      teams: [
        { id: r.team1_id, name: r.team1_name, side: side(r.team1_side) },
        { id: r.team2_id, name: r.team2_name, side: side(r.team2_side) },
      ],
    }));
}

export function loadRosters(dir: string): RosterRow[] {
  return readCsv(dir, 'meta/rosters.csv')
    .filter((r) => r.title === 'lol')
    .map((r) => ({
      seriesId: r.series_id,
      gameId: r.game_id,
      gameNumber: Number(r.game_number),
      teamId: r.team_id,
      teamName: r.team_name,
      playerId: r.player_id,
      playerName: r.player_name.trim(),
      champion: r.character_name,
      session: Number(r.session || '1'),
    }));
}

interface RawEvent {
  id: string;
  type: string;
  actor?: { id?: string; state?: { name?: string; side?: string } };
  target?: { id?: string; state?: { name?: string } };
  seriesStateDelta?: { games?: { id?: string; draftActions?: { sequenceNumber?: number }[] }[] };
  revertedEventId?: string;
}

/** Streams one series feed and returns only the events the draft parser needs, in source order. */
export async function readFeedEvents(dir: string, relFile: string): Promise<FeedEvent[]> {
  const input = fs.createReadStream(path.join(dir, relFile)).pipe(zlib.createZstdDecompress());
  const lines = readline.createInterface({ input, crlfDelay: Infinity });
  const out: FeedEvent[] = [];
  let session = 0;
  for await (const line of lines) {
    if (!line) continue;
    const env = JSON.parse(line) as { occurredAt: string; sequenceNumber: number; events: RawEvent[] };
    for (const ev of env.events) {
      if (!KEEP_TYPES.has(ev.type)) continue;
      if (ev.type === 'grid-started-feed') {
        session++;
        continue;
      }
      const game = ev.seriesStateDelta?.games?.[0];
      out.push({
        session: Math.max(session, 1),
        envelopeSequence: env.sequenceNumber,
        occurredAt: env.occurredAt,
        eventId: ev.id,
        type: ev.type,
        actorId: ev.actor?.id,
        actorName: ev.actor?.state?.name,
        actorSide: ev.actor?.state?.side,
        targetId: ev.target?.id,
        targetName: ev.target?.state?.name,
        deltaGameId: game?.id,
        draftSequence: game?.draftActions?.[0]?.sequenceNumber,
        revertedEventId: ev.revertedEventId,
      });
    }
  }
  return out;
}
