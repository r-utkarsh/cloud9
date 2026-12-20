import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { writeDemoLeague } from './demo-league.ts';
import { compareFromInput, ledgerFromInput } from './workspace-core.ts';
import { listSeries, loadExample, loadWorkspace } from './workspace.ts';

test('the demo final supports Game 4 pools, ban pressure and plan comparison without seeing the recorded draft', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'fearless-demo-test-'));
  try {
    writeDemoLeague(directory);
    const example = loadExample(directory);
    assert.ok(example);
    assert.equal(example.selection.targetGame, 4);
    assert.deepEqual(listSeries(directory).find((series) => series.id === example.selection.seriesId)?.sessions[0].targets, [2, 3, 4, 5]);
    const blind = await loadWorkspace(example.selection, true, directory);
    assert.deepEqual(blind.series.games.map(({ gameNumber }) => gameNumber), [1, 2, 3]);
    const ledger = ledgerFromInput(blind);
    assert.equal(ledger.locked.length, 30);
    assert.equal(ledger.pools[0].players.find(({ role }) => role === 'Top')?.player, 'Tidewall');
    assert.deepEqual(ledger.banPressure.find(({ champion, teamName }) => champion === 'Vi' && teamName === 'Granite Foxes')?.games, [1, 2, 3]);
    assert.ok(ledger.banTargets.length > 0);
    const request = { ...example.selection, edit: example.edit, plans: example.plans };
    const edited = compareFromInput(request, blind);
    assert.ok('ledger' in edited);
    assert.deepEqual(edited.plans.map(({ originalAvailable, before }) => [originalAvailable, before.available]), [[true, false], [false, true]]);
    assert.ok(edited.ledger.locked.some((lock) => lock.champion === 'Fiora' && lock.edited));
    assert.ok(!edited.ledger.locked.some((lock) => lock.champion === "K'Sante"));
    const recorded = await loadWorkspace(example.selection, false, directory);
    assert.deepEqual(recorded.series.games.map(({ gameNumber }) => gameNumber), [1, 2, 3, 4]);
    const replay = compareFromInput(request, recorded);
    assert.ok('actions' in replay);
    assert.equal(replay.actions.length, 20);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
