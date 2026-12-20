import { compareFromInput, readComparison, readSelection, setupFromInput, type WorkspaceInput } from '../cli/fearless/workspace-core.ts'
import type { ChampionCatalog } from '../cli/fearless/champions.ts'
import type { ChampionCount, PlayerHistory } from '../cli/fearless/history.ts'

type SerializedPlayer = Omit<PlayerHistory, 'champions'> & { champions: [string, ChampionCount][] }
type SerializedInput = Omit<WorkspaceInput, 'planHistories' | 'opponentHistories' | 'catalog'> & {
  planHistories: SerializedPlayer[]
  opponentHistories: SerializedPlayer[]
  catalog: Omit<ChampionCatalog, 'byKey'> & { byKey: [string, string][] }
}

async function read(file: string, signal: AbortSignal) {
  const response = await fetch(import.meta.env.BASE_URL + 'sample/' + file + '.json', { signal })
  if (!response.ok) throw new Error('The fictional series data could not load.')
  return response.json()
}

export async function loadFictional(path: string, body: unknown, signal: AbortSignal) {
  if (path === 'series') return read('series', signal)
  const { seriesId, session, teamId, targetGame } = readSelection(body)
  const mode = path === 'recorded' ? 'recorded' : 'blind'
  const file = [seriesId, session, teamId, targetGame, mode].join('_')
  const data: SerializedInput = await read(file, signal)
  const players = (list: SerializedPlayer[]) => list.map((player) => ({
    ...player, champions: new Map(player.champions),
  }))
  const input: WorkspaceInput = {
    ...data,
    planHistories: players(data.planHistories),
    opponentHistories: players(data.opponentHistories),
    catalog: { ...data.catalog, byKey: new Map(data.catalog.byKey) },
  }
  return path === 'setup' ? setupFromInput(input) : compareFromInput(readComparison(body), input)
}
