import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { BlindComparison, CompareRequest, DraftSetup, RecordedComparison, Selection, SeriesOption } from '../cli/fearless/workspace-types.ts'
import type { Plan, PlanSlot } from '../cli/fearless/plans.ts'
import { BlindView, RecordedView } from './ComparisonViews'
import './App.css'

type Load<T> = { data: T; message?: never } | { data?: never; message: string }

async function load<T>(path: string, signal: AbortSignal, body?: unknown): Promise<Load<T>> {
  if (import.meta.env.MODE === 'pages') {
    try {
      const { loadFictional } = await import('./fictional-demo')
      return { data: await loadFictional(path, body, signal) as T }
    } catch (error) {
      return { message: error instanceof Error ? error.message : 'Could not load the fictional demo.' }
    }
  }
  try {
    const response = await fetch('/api/' + path, body === undefined ? { signal } : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
    if (!response.headers.get('content-type')?.includes('application/json')) {
      return { message: 'Start the local app with npm run dev or npm run preview.' }
    }
    const data = await response.json()
    return response.ok ? { data } : { message: data.error ?? 'The draft workspace could not load.' }
  } catch {
    return { message: 'Could not connect to the local draft server.' }
  }
}

function Loading({ children }: { children: string }) {
  return <p className="state" role="status">{children}</p>
}

function LoadError({ message, retry }: { message: string; retry?: () => void }) {
  return <div className="state" role="alert"><p>{message}</p>{retry && <button type="button" onClick={retry}>Retry</button>}</div>
}

function ReferenceFooter({ reference, sample }: { reference?: { matched: number; compared: number }; sample: boolean }) {
  return <footer className="footer">
    <span>{sample ? "Source: fictional series and player history." : "Source: local GRID series feed and roster history."}</span>
    {!!reference?.compared && <span>Leaguepedia draft check · {reference.matched}/{reference.compared} actions match</span>}
  </footer>
}

function RecordedResult({ request, blind, team }: { request: CompareRequest; blind: BlindComparison; team: string }) {
  const [result, setResult] = useState<Load<RecordedComparison>>()
  useEffect(() => {
    const controller = new AbortController()
    void load<RecordedComparison>('recorded', controller.signal, request).then((value) => {
      if (!controller.signal.aborted) setResult(value)
    })
    return () => controller.abort()
  }, [request])
  if (!result) return <Loading>Loading recorded draft…</Loading>
  if (!result.data) return <LoadError message={result.message} />
  return <>
    <RecordedView data={result.data} blind={blind} target={request.targetGame} team={team} />
    <ReferenceFooter reference={result.data.reference} sample={request.seriesId === "S-1"} />
  </>
}

function Results({ request, setup }: { request: CompareRequest; setup: DraftSetup }) {
  const [result, setResult] = useState<Load<BlindComparison>>()
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    void load<BlindComparison>('blind', controller.signal, request).then((value) => {
      if (!controller.signal.aborted) setResult(value)
    })
    return () => controller.abort()
  }, [request])

  if (!result) return <Loading>Comparing plans…</Loading>
  if (!result.data) return <LoadError message={result.message} />
  return <section className="result-area" aria-label="Comparison results">
    <nav className="view-switch" aria-label="Draft analysis view">
      <button type="button" aria-pressed={!revealed} onClick={() => setRevealed(false)}>Blind pre-draft</button>
      <button type="button" aria-pressed={revealed} onClick={() => setRevealed(true)}>Reveal recorded draft</button>
    </nav>
    {revealed
      ? <RecordedResult request={request} blind={result.data} team={setup.team} />
      : <>
          <BlindView data={result.data} setup={setup} target={request.targetGame} />
          <ReferenceFooter reference={result.data.reference} sample={request.seriesId === "S-1"} />
        </>}
  </section>
}

const roles = ['Top', 'Jungle', 'Mid', 'Bot', 'Support']

function emptySlot(): PlanSlot {
  return { player: '', role: '', champion: '' }
}

function emptyPlan(index: number): Plan {
  const id = String.fromCharCode(65 + index)
  return { id, label: 'Plan ' + id, slots: [emptySlot(), emptySlot()] }
}

const examplePlans: Plan[] = [
  { id: 'A', label: 'Bot comfort', slots: [{ player: 'Ruler', role: 'Bot', champion: 'Jhin' }, { player: 'Duro', role: 'Support', champion: 'Alistar' }] },
  { id: 'B', label: 'Mid-jungle comfort', slots: [{ player: 'Chovy', role: 'Mid', champion: 'Ahri' }, { player: 'Canyon', role: 'Jungle', champion: 'Skarner' }] },
  { id: 'C', label: 'Top-side', slots: [{ player: 'Kiin', role: 'Top', champion: 'Jayce' }, { player: 'Canyon', role: 'Jungle', champion: 'Wukong' }] },
]

const samplePlans: Plan[] = [
  { id: 'A', label: 'Engage', slots: [{ player: 'Wren', role: 'Support', champion: 'Saffron' }, { player: 'Tor', role: 'Top', champion: 'Tundra' }] },
  { id: 'B', label: 'Skirmish', slots: [{ player: 'Mira', role: 'Mid', champion: 'Tundra' }, { player: 'Ash', role: 'Bot', champion: 'Quince' }] },
]

function Editor({ setup, selection, example }: { setup: DraftSetup; selection: Selection; example: boolean }) {
  const sample = selection.seriesId === 'S-1'
  const [pick, setPick] = useState(example ? (sample ? '1:7' : '1:20') : '')
  const [replacement, setReplacement] = useState(example ? (sample ? 'Saffron' : 'Jayce') : '')
  const [plans, setPlans] = useState(() => example ? (sample ? samplePlans : examplePlans) : [emptyPlan(0), emptyPlan(1)])
  const [run, setRun] = useState<{ number: number; request: CompareRequest }>()
  const [expanded, setExpanded] = useState(true)
  const selectedPick = setup.picks.find(({ gameNumber, slot }) => gameNumber + ':' + slot === pick)

  function changePlans(next: Plan[]) {
    setPlans(next)
    setRun(undefined)
  }

  function updatePlan(index: number, patch: Partial<Plan>) {
    changePlans(plans.map((plan, i) => i === index ? { ...plan, ...patch } : plan))
  }

  function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedPick) return
    setRun({
      number: (run?.number ?? 0) + 1,
      request: {
        ...selection,
        edit: { gameNumber: selectedPick.gameNumber, slot: selectedPick.slot, champion: replacement },
        plans,
      },
    })
  }

  return <>
    <section className="panel workspace" aria-labelledby="workspace-title">
      <header className="panel-head">
        <div>
          <h2 id="workspace-title">{setup.team} <span className="versus">vs</span> {setup.opponent}</h2>
          <p>Game {selection.targetGame} comparison{setup.patch && ' · Patch ' + setup.patch}</p>
        </div>
        {run && <button className="secondary-button" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide editor' : 'Edit scenario'}</button>}
      </header>
      {expanded && <form onSubmit={compare}>
        <datalist id="champions">{setup.champions.map((champion) => <option key={champion} value={champion} />)}</datalist>
        <div className="edit-fields">
          <label>Earlier pick
            <select aria-label="Earlier pick" required value={pick} onChange={(event) => { setPick(event.target.value); setRun(undefined) }}>
              <option value="">Choose a pick</option>
              {setup.picks.map((item) => {
                const key = item.gameNumber + ':' + item.slot
                return <option value={key} key={key}>G{item.gameNumber} · Slot {item.slot} · {item.champion} · {item.player ?? item.teamName}</option>
              })}
            </select>
          </label>
          <label>Replacement champion
            <input list="champions" required maxLength={100} value={replacement} placeholder="Type a champion" onChange={(event) => { setReplacement(event.target.value); setRun(undefined) }} />
          </label>
        </div>
        {setup.championCatalog === 'dataset-observed' && <p className="field-note">Champion suggestions come from the GRID dataset. A local Data Dragon list enables patch-specific names.</p>}
        <div className="editor-plans">
          {plans.map((plan, index) => (
            <fieldset key={plan.id} className="editor-plan">
              <legend>Plan {plan.id}</legend>
              <div className="plan-label">
                <label>Name <input required maxLength={100} value={plan.label} onChange={(event) => updatePlan(index, { label: event.target.value })} /></label>
                {plans.length > 2 && <button type="button" className="secondary-button" aria-label={'Remove plan ' + plan.id} onClick={() => changePlans(plans.filter((_, i) => i !== index).map((item, i) => ({ ...item, id: String.fromCharCode(65 + i) })))}>Remove plan</button>}
              </div>
              {plan.slots.map((slot, slotIndex) => {
                const update = (patch: Partial<PlanSlot>) => updatePlan(index, {
                  slots: plan.slots.map((assignment, i) => i === slotIndex ? { ...assignment, ...patch } : assignment),
                })
                return <div className="assignment-fields" key={slotIndex} role="group" aria-label={'Assignment ' + (slotIndex + 1)}>
                  <label>Player
                    <select aria-label="Player" required value={slot.player} onChange={(event) => update({ player: event.target.value })}>
                      <option value="">Choose player</option>
                      {setup.players.map((player) => <option key={player}>{player}</option>)}
                    </select>
                  </label>
                  <label>Role
                    <select aria-label="Role" required value={slot.role} onChange={(event) => update({ role: event.target.value })}>
                      <option value="">Choose role</option>
                      {roles.map((role) => <option key={role}>{role}</option>)}
                    </select>
                  </label>
                  <label>Champion
                    <input list="champions" required maxLength={100} value={slot.champion} placeholder="Type a champion" onChange={(event) => update({ champion: event.target.value })} />
                  </label>
                </div>
              })}
              <div className="assignment-actions">
                {plan.slots.length < 3
                  ? <button type="button" className="secondary-button" onClick={() => updatePlan(index, { slots: [...plan.slots, emptySlot()] })}>Add third assignment</button>
                  : <button type="button" className="secondary-button" onClick={() => updatePlan(index, { slots: plan.slots.slice(0, 2) })}>Remove third assignment</button>}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="editor-actions">
          <p className="field-note">Roles are coach-stated. The comparison opens with Game {selection.targetGame} hidden.</p>
          {plans.length < 6 && <button type="button" className="secondary-button" onClick={() => changePlans([...plans, emptyPlan(plans.length)])}>Add plan</button>}
          <button type="submit" className="primary-button">Compare plans</button>
        </div>
      </form>}
      {!expanded && run && <p className="field-note">Game {run.request.edit.gameNumber} slot {run.request.edit.slot} · {selectedPick?.champion} → {run.request.edit.champion}</p>}
    </section>
    {run && <Results key={run.number} request={run.request} setup={setup} />}
  </>
}

function Setup({ selection, example }: { selection: Selection; example: boolean }) {
  const [result, setResult] = useState<Load<DraftSetup>>()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    void load<DraftSetup>('setup', controller.signal, selection).then((value) => {
      if (!controller.signal.aborted) setResult(value)
    })
    return () => controller.abort()
  }, [selection, attempt])
  if (!result) return <Loading>Loading earlier picks and team roster…</Loading>
  if (!result.data) return <LoadError message={result.message} retry={() => { setResult(undefined); setAttempt(attempt + 1) }} />
  return <Editor setup={result.data} selection={selection} example={example} />
}

function SeriesPicker({ series }: { series: SeriesOption[] }) {
  const [search, setSearch] = useState('')
  const [selection, setSelection] = useState<Selection>()
  const [version, setVersion] = useState(0)
  const [example, setExample] = useState(false)
  const chosen = series.find(({ id }) => id === selection?.seriesId)
  const session = chosen?.sessions.find(({ number }) => number === selection?.session)
  const sessionDefault = (seriesId: string, value: SeriesOption['sessions'][number], teamId = value.teams[0].id) => ({
    seriesId, session: value.number, teamId, targetGame: value.targets.includes(3) ? 3 : value.targets[0],
  })
  const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const filtered = series.filter((item) => {
    const searchable = [item.id, item.event, item.stage, item.date, ...item.sessions.flatMap(({ teams }) => teams.map(({ name }) => name))]
      .join(' ').toLowerCase()
    return terms.every((term) => searchable.includes(term))
  })
  const options = chosen && !filtered.includes(chosen) ? [chosen, ...filtered] : filtered
  const showcase = series.find(({ id }) => id === '2821020') ?? series.find(({ id }) => id === 'S-1')
  const sample = showcase?.id === 'S-1'
  const caseSession = showcase?.sessions.find(({ number, targets }) => number === 1 && targets.includes(3))
  const caseTeam = caseSession?.teams.find(({ name }) => name === (sample ? 'Harbor Owls' : 'Gen.G Esports'))

  function select(next: Selection | undefined) {
    setExample(false)
    setSelection(next)
  }

  return <>
    <section className="panel series-picker" aria-labelledby="series-title">
      <header className="panel-head">
        <div><h2 id="series-title">Series setup</h2><p>Choose the match, planning team, and game you want to prepare for.</p></div>
        {showcase && caseSession && caseTeam && <button className="secondary-button" type="button" onClick={() => {
          setSearch('')
          setExample(true)
          setVersion(version + 1)
          setSelection(sessionDefault(showcase.id, caseSession, caseTeam.id))
        }}>{sample ? 'Load fictional example' : 'Load Case B example'}</button>}
      </header>
      <div className="series-fields">
        <label>Find a series <input type="search" placeholder="Team, event, date, or ID" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <label>Series
          <select aria-label="Series" value={selection?.seriesId ?? ''} onChange={(event) => {
            const item = series.find(({ id }) => id === event.target.value)
            select(item && sessionDefault(item.id, item.sessions[0]))
          }}>
            <option value="">{options.length ? 'Choose a series' : 'No matching series'}</option>
            {options.map((item) => <option key={item.id} value={item.id}>
              {item.sessions[0].teams.map(({ name }) => name).join(' vs ')} · {item.date} · {item.event} · {item.id}
            </option>)}
          </select>
        </label>
        {selection && chosen && session && <>
          {chosen.sessions.length > 1 && <label>Session
            <select aria-label="Session" value={selection.session} onChange={(event) => {
              const value = chosen.sessions.find(({ number }) => number === Number(event.target.value))
              if (value) select(sessionDefault(chosen.id, value))
            }}>
              {chosen.sessions.map(({ number }) => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>}
          <label>Planning team
            <select aria-label="Planning team" value={selection.teamId} onChange={(event) => select({ ...selection, teamId: event.target.value })}>
              {session.teams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label>Target game
            <select aria-label="Target game" value={selection.targetGame} onChange={(event) => select({ ...selection, targetGame: Number(event.target.value) })}>
              {session.targets.map((number) => <option key={number} value={number}>Game {number}</option>)}
            </select>
          </label>
        </>}
      </div>
    </section>
    {selection && <Setup key={JSON.stringify([selection, version])} selection={selection} example={example} />}
  </>
}

function App() {
  const [series, setSeries] = useState<Load<SeriesOption[]>>()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    void load<SeriesOption[]>('series', controller.signal).then((value) => {
      if (!controller.signal.aborted) setSeries(value)
    })
    return () => controller.abort()
  }, [attempt])

  return <>
    <header className="masthead">
      <div className="shell brand">
        <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span>Fearless<span className="brand-secondary"> / Draft Lab</span></span>
        <span className="brand-game">League of Legends</span>
      </div>
    </header>
    <main className="shell">
      <section className="hero" aria-labelledby="workspace-heading">
        <div>
          <h1 id="workspace-heading">Draft workspace</h1>
          <p>Change an earlier pick and see which plans are available under hard Fearless.</p>
        </div>
      </section>
      {!series ? <Loading>Loading the local series catalog…</Loading>
        : series.data ? <SeriesPicker series={series.data} />
        : <LoadError message={series.message} retry={() => { setSeries(undefined); setAttempt(attempt + 1) }} />}
    </main>
  </>
}

export default App
