import { MANUAL_SERIES_ID } from '../cli/fearless/manual-series.ts'
import { compareFromInput, readComparison, readSelection, setupFromInput, type WorkspaceInput } from '../cli/fearless/workspace-core.ts'

/** The typed-in series currently on screen. Everything about it is computed in the browser. */
let current: WorkspaceInput | undefined

export function setManualInput(input: WorkspaceInput | undefined) {
  current = input
}

export function isManualRequest(body: unknown): boolean {
  return (body as { seriesId?: unknown } | undefined)?.seriesId === MANUAL_SERIES_ID
}

export function loadManual(path: string, body: unknown) {
  const selection = readSelection(body)
  if (!current || current.planTeam.id !== selection.teamId || current.targetGame !== selection.targetGame) {
    throw new Error('The typed-in series changed. Compare again.')
  }
  if (path === 'setup') return setupFromInput(current)
  if (path === 'blind') return compareFromInput(readComparison(body), current)
  throw new Error('A typed-in series has no recorded draft to reveal.')
}
