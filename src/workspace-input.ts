import type { ChampionCatalog } from '../cli/fearless/champions.ts'
import type { ChampionCount, PlayerHistory } from '../cli/fearless/history.ts'
import type { WorkspaceInput } from '../cli/fearless/workspace-core.ts'
import type { TeamContext } from '../cli/fearless/workspace-types.ts'

/** JSON shapes of the analysis inputs: every Map travels as an array of entries. */
export type SerializedPlayer = Omit<PlayerHistory, 'champions'> & { champions: [string, ChampionCount][] }
export type SerializedCatalog = Omit<ChampionCatalog, 'byKey'> & { byKey: [string, string][] }
export type SerializedInput = Omit<WorkspaceInput, 'planHistories' | 'opponentHistories' | 'catalog'> & {
  planHistories: SerializedPlayer[]
  opponentHistories: SerializedPlayer[]
  catalog: SerializedCatalog
}
export type SerializedTeam = Omit<TeamContext, 'players'> & { players: SerializedPlayer[] }

export function revivePlayers(list: SerializedPlayer[]): PlayerHistory[] {
  return list.map((player) => ({ ...player, champions: new Map(player.champions) }))
}

export function reviveCatalog(catalog: SerializedCatalog): ChampionCatalog {
  return { ...catalog, byKey: new Map(catalog.byKey) }
}

export function reviveInput(data: SerializedInput): WorkspaceInput {
  return {
    ...data,
    planHistories: revivePlayers(data.planHistories),
    opponentHistories: revivePlayers(data.opponentHistories),
    catalog: reviveCatalog(data.catalog),
  }
}

export function reviveTeam(data: SerializedTeam): TeamContext {
  return { ...data, players: revivePlayers(data.players) }
}
