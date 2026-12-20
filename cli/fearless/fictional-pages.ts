import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { DEMO_ROLES, writeDemoLeague } from './demo-league.ts';
import { listSeries, listTeams, loadExample, loadTeamContext, loadUpcomingCatalog, loadWorkspace } from './workspace.ts';

export function fictionalPages(): Plugin {
  return {
    name: 'fictional-pages',
    async generateBundle() {
      const directory = await mkdtemp(join(tmpdir(), 'fearless-pages-'));
      try {
        writeDemoLeague(directory);
        const catalog = listSeries(directory);
        const emit = (fileName: string, data: unknown) => this.emitFile({
          type: 'asset', fileName, source: JSON.stringify(data, (_key, value) => value instanceof Map ? [...value] : value),
        });
        emit('sample/series.json', catalog);
        emit('sample/example.json', loadExample(directory));
        emit('sample/roles.json', DEMO_ROLES);
        emit('sample/champions.json', loadUpcomingCatalog(undefined, directory));
        const teams = listTeams(directory);
        emit('sample/teams.json', teams);
        for (const team of teams) emit('sample/team_' + team.id + '.json', loadTeamContext(team.id, undefined, directory));
        for (const series of catalog) {
          for (const session of series.sessions) {
            for (const team of session.teams) {
              for (const targetGame of session.targets) {
                for (const blind of [true, false]) {
                  const selection = { seriesId: series.id, session: session.number, teamId: team.id, targetGame };
                  const input = await loadWorkspace(selection, blind, directory);
                  const key = [series.id, session.number, team.id, targetGame, blind ? 'blind' : 'recorded'].join('_');
                  emit('sample/' + key + '.json', input);
                }
              }
            }
          }
        }
        this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    },
  };
}
