/**
 * Fearless plan-survival CLI (Category 2 prototype).
 *
 *   node cli/fearless-cli.ts inspect --series <id> --team <name|id> [--target-game 3] [--blind]
 *   node cli/fearless-cli.ts compare --series <id> --team <name|id> --edit G1:17=Alistar \
 *        --plan "A;Label;Player/role/Champion,Player/role/Champion" --plan "B;..." \
 *        [--target-game 3] [--reference local-data/references/<id>.csv] [--blind]
 *
 * Common options: --data <STL_DATA_DIR> (default: env STL_DATA_DIR), --session <n> (default 1).
 * GRID data is read in place; nothing is written to the project.
 */
import fs from 'node:fs';
import { compareScenarios } from './fearless/analysis.ts';
import { parseArgs, parseEdit, parsePlan, single, UsageError, type ParsedArgs } from './fearless/args.ts';
import { loadGames, loadRosters, loadSeriesIndex, readFeedEvents, resolveDataDir } from './fearless/grid-source.ts';
import { buildPlayerHistories, playerKey, type PlayerHistory, type PlayerRef } from './fearless/history.ts';
import { parseFeed, reconcileSeries } from './fearless/parse.ts';
import { compareWithReference, parseReference } from './fearless/reference.ts';
import { formatCompare, formatInspect, type ReportContext } from './fearless/report.ts';
import { replaySeries } from './fearless/rules.ts';
import type { GameMeta, MetaTeam, RosterRow } from './fearless/types.ts';

const USAGE = `usage:
  node cli/fearless-cli.ts inspect --series <id> --team <name|id> [--target-game 3] [--blind]
  node cli/fearless-cli.ts compare --series <id> --team <name|id> --edit G<n>:<slot>=<Champion>
       --plan "A;Label;Player/role/Champion,Player/role/Champion" --plan "B;Label;..."
       [--target-game 3] [--reference <csv>] [--blind]
options: --data <dir> (or env STL_DATA_DIR), --session <n> (default 1)
  --blind      do not read or print the target game's draft (for pre-registering plans)
  --reference  independent pick/ban CSV: game,slot,side,kind,champion,team`;

function resolveTeam(teams: MetaTeam[], query: string): { planTeam: MetaTeam; opponent: MetaTeam } {
  const q = query.toLowerCase();
  const matches = teams.filter((t) => t.id === query || t.name.toLowerCase() === q);
  const loose = matches.length > 0 ? matches : teams.filter((t) => t.name.toLowerCase().includes(q));
  if (loose.length !== 1) throw new UsageError(`--team "${query}" must match exactly one of: ${teams.map((t) => `${t.name} (${t.id})`).join(', ')}`);
  const planTeam = loose[0];
  return { planTeam, opponent: teams.find((t) => t.id !== planTeam.id)! };
}

function seriesPlayers(rosters: RosterRow[], seriesId: string, session: number, teamId: string, beforeGame: number): PlayerRef[] {
  const refs = new Map<string, PlayerRef>();
  for (const r of rosters) {
    if (r.seriesId === seriesId && r.session === session && r.teamId === teamId && r.gameNumber < beforeGame) {
      refs.set(r.playerId, { playerId: r.playerId, player: r.playerName, teamId });
    }
  }
  return [...refs.values()];
}

async function load(args: ParsedArgs) {
  const dataDir = resolveDataDir(single(args, 'data'));
  const seriesId = single(args, 'series', true);
  const session = Number(single(args, 'session') ?? '1');
  const targetGame = Number(single(args, 'target-game') ?? '3');
  if (!Number.isInteger(targetGame) || targetGame < 2) throw new UsageError('--target-game must be an integer >= 2');

  const index = loadSeriesIndex(dataDir).find((s) => s.seriesId === seriesId);
  if (!index) throw new UsageError(`series ${seriesId} is not in lol/series.csv`);
  const games = loadGames(dataDir);
  const rosters = loadRosters(dataDir);
  const seriesRosters = rosters.filter((r) => r.seriesId === seriesId);
  const events = await readFeedEvents(dataDir, index.file);
  const series = reconcileSeries(parseFeed(events), games, { seriesId, session, rosters: seriesRosters });

  const metaRows: GameMeta[] = games.filter((g) => g.seriesId === seriesId && g.session === session);
  if (metaRows.length === 0) throw new UsageError(`series ${seriesId} has no metadata rows for session ${session}`);
  const { planTeam, opponent } = resolveTeam(metaRows[0].teams.map((t) => ({ id: t.id, name: t.name })), single(args, 'team', true));
  const cutoff = metaRows.map((g) => g.startedAt).sort()[0];

  const planPlayers = seriesPlayers(rosters, seriesId, session, planTeam.id, targetGame);
  const opponentPlayers = seriesPlayers(rosters, seriesId, session, opponent.id, targetGame);
  const histories = buildPlayerHistories(rosters, games, { before: cutoff, players: [...planPlayers, ...opponentPlayers] });
  const planHistories = planPlayers.map((p) => histories.get(p.playerId)!);
  const opponentHistories = opponentPlayers.map((p) => histories.get(p.playerId)!);

  const blind = args.switches.has('blind');
  const referenceFile = single(args, 'reference');
  const ctx: ReportContext = { seriesId, event: index.event, stage: index.stage, planTeam, opponent, targetGame, blind, referenceFile };
  if (referenceFile) {
    const reference = parseReference(fs.readFileSync(referenceFile, 'utf8'));
    const gameNumbers = Array.from({ length: blind ? targetGame - 1 : targetGame }, (_, i) => i + 1);
    ctx.reference = compareWithReference(series, reference, gameNumbers);
  }
  return { series, ctx, planHistories, opponentHistories, targetGame, blind, planTeam, opponent };
}

function historyLookup(players: PlayerHistory[]) {
  return (name: string) => players.find((p) => playerKey(p.player) === playerKey(name));
}

async function main(argv: string[]): Promise<number> {
  const args = parseArgs(argv);
  if (args.command === 'help' || args.switches.has('help')) {
    console.log(USAGE);
    return 0;
  }
  if (args.command !== 'inspect' && args.command !== 'compare') throw new UsageError(`unknown command "${args.command}"`);

  const { series, ctx, planHistories, opponentHistories, targetGame, blind, planTeam, opponent } = await load(args);

  if (args.command === 'inspect') {
    const earlier = series.games.filter((g) => g.gameNumber < targetGame);
    const replay = earlier.every((g) => g.status !== 'unresolved') ? replaySeries(earlier) : undefined;
    console.log(formatInspect(series, ctx, replay?.legal ? replay.lockouts : undefined, [
      { team: planTeam, players: planHistories },
      { team: opponent, players: opponentHistories },
    ]));
    return 0;
  }

  const plans = (args.flags.get('plan') ?? []).map(parsePlan);
  if (plans.length !== 2) throw new UsageError('compare needs exactly two --plan options');
  const lookup = historyLookup(planHistories);
  for (const plan of plans) {
    for (const slot of plan.slots) {
      if (!lookup(slot.player)) {
        throw new UsageError(`plan ${plan.id}: player "${slot.player}" is not on ${planTeam.name} in this series (${planHistories.map((p) => p.player).join(', ')})`);
      }
    }
  }
  const editText = single(args, 'edit');
  const result = compareScenarios({
    series,
    planTeamId: planTeam.id,
    targetGame,
    plans,
    edit: editText ? parseEdit(editText) : undefined,
    history: lookup,
    opponentHistories,
    blind,
  });
  console.log(formatCompare(series, result, ctx));
  return result.prerequisiteIssues.length > 0 ? 2 : 0;
}

main(process.argv.slice(2)).then(
  (code) => process.exit(code),
  (e: unknown) => {
    if (e instanceof UsageError) {
      console.error(`error: ${e.message}\n\n${USAGE}`);
    } else {
      console.error(e instanceof Error ? e.stack ?? e.message : e);
    }
    process.exit(1);
  },
);
