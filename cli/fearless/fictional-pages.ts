import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { writeDataset } from './sample-dataset.ts';
import { listSeries, loadWorkspace } from './workspace.ts';

export function fictionalPages(): Plugin {
  return {
    name: 'fictional-pages',
    async generateBundle() {
      const directory = await mkdtemp(join(tmpdir(), 'fearless-pages-'));
      try {
        writeDataset(directory);
        const catalog = listSeries(directory);
        const emit = (fileName: string, data: unknown) => this.emitFile({
          type: 'asset', fileName, source: JSON.stringify(data, (_key, value) => value instanceof Map ? [...value] : value),
        });
        emit('sample/series.json', catalog);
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
