import { existsSync } from 'node:fs';
import { UsageError, type ParsedArgs } from './args.ts';
import { loadGames, loadSeriesIndex, resolveDataDir } from './grid-source.ts';
import { loadAnalysis } from './load-analysis.ts';
import { checkPrerequisites } from './parse.ts';
import type { GameMeta } from './types.ts';
import { compareFromInput, setupFromInput, type WorkspaceInput } from './workspace-core.ts';
import type { CompareRequest, Selection, SeriesOption } from './workspace-types.ts';

export function listSeries(dataDir?: string): SeriesOption[] {
  const dir = resolveDataDir(dataDir);
  const bySeries = new Map<string, Map<number, GameMeta[]>>();
  for (const game of loadGames(dir)) {
    if (!game.sessionValid) continue;
    const sessions = bySeries.get(game.seriesId) ?? new Map<number, GameMeta[]>();
    const games = sessions.get(game.session) ?? [];
    games.push(game);
    sessions.set(game.session, games);
    bySeries.set(game.seriesId, sessions);
  }

  return loadSeriesIndex(dir).flatMap((row) => {
    const sessions = [...(bySeries.get(row.seriesId) ?? [])].flatMap(([number, games]) => {
      const first = games.find((game) => game.gameNumber === 1);
      if (!first) return [];
      const targets: number[] = [];
      for (let target = 2; games.some((game) => game.gameNumber === target) &&
        games.some((game) => game.gameNumber === target - 1 && game.finished); target++) {
        targets.push(target);
      }
      return targets.length ? [{ number, teams: first.teams.map(({ id, name }) => ({ id, name })), targets }] : [];
    });
    return sessions.length ? [{ id: row.seriesId, event: row.event, stage: row.stage, date: row.scheduledStart.slice(0, 10), sessions }] : [];
  }).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export async function loadWorkspace(selection: Selection, blind: boolean, demoDir?: string): Promise<WorkspaceInput> {
  const { seriesId, teamId, session, targetGame } = selection;
  const flags: ParsedArgs['flags'] = new Map([
    ['series', [seriesId]], ['team', [teamId]], ['session', [String(session)]], ['target-game', [String(targetGame)]],
  ]);
  if (demoDir) flags.set('data', [demoDir]);
  if (session === 1 && !demoDir) {
    const referenceFile = [
      'local-data/references/' + seriesId + '.csv',
      'local-data/validation/fallback-study/references/' + seriesId + '.csv',
    ].find(existsSync);
    if (referenceFile) flags.set('reference', [referenceFile]);
  }
  const input = await loadAnalysis({ command: 'compare', flags, switches: new Set(blind ? ['blind'] : []) });
  const issues = checkPrerequisites(input.series, targetGame);
  if (issues.length) throw new UsageError(issues.map((issue) => issue.message).join(' '));
  const { ctx, ...analysis } = input;
  return { ...analysis, targetSides: ctx.targetSides, reference: ctx.reference };
}

export async function loadDraftSetup(selection: Selection) {
  return setupFromInput(await loadWorkspace(selection, true));
}

export async function compareWorkspace(request: CompareRequest, blind: boolean) {
  return compareFromInput(request, await loadWorkspace(request, blind));
}
