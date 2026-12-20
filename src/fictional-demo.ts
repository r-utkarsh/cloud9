import { compareFromInput, readComparison, readSelection, setupFromInput } from '../cli/fearless/workspace-core.ts'
import { reviveInput, type SerializedInput } from './workspace-input'

async function read(file: string, signal: AbortSignal) {
  const response = await fetch(import.meta.env.BASE_URL + 'sample/' + file + '.json', {
    signal,
    cache: 'no-cache',
    headers: { Accept: 'application/json' },
  })
  if (response.status === 404 || (response.ok && !response.headers.get('content-type')?.includes('application/json'))) {
    throw new Error('This tab is using an older version of the demo. Refresh the page to load the current series.')
  }
  if (!response.ok) throw new Error('The fictional demo data could not load.')
  return response.json()
}

function teamId(body: unknown): string {
  const id = (body as { teamId?: unknown } | undefined)?.teamId
  if (typeof id !== 'string' || !/^[a-zA-Z0-9-]{1,40}$/.test(id)) throw new Error('Choose a valid team.')
  return id
}

/** The public demo has no server: every request is answered from pre-built fictional JSON files. */
export async function loadFictional(path: string, body: unknown, signal: AbortSignal) {
  if (path === 'series' || path === 'teams' || path === 'example' || path === 'roles' || path === 'champions') return read(path, signal)
  if (path === 'team') return read('team_' + teamId(body), signal)
  const { seriesId, session, teamId: team, targetGame } = readSelection(body)
  const mode = path === 'recorded' ? 'recorded' : 'blind'
  const data: SerializedInput = await read([seriesId, session, team, targetGame, mode].join('_'), signal)
  if (path === 'workspace') return data
  const input = reviveInput(data)
  return path === 'setup' ? setupFromInput(input) : compareFromInput(readComparison(body), input)
}
