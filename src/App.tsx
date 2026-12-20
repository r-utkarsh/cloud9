import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { isFictionalSeries, type BlindComparison, type CompareRequest, type DraftSetup, type ExampleCase, type RecordedComparison, type Selection, type SeriesOption } from '../cli/fearless/workspace-types.ts'
import type { Plan, PlanSlot } from '../cli/fearless/plans.ts'
import { ledgerFromInput, setupFromInput } from '../cli/fearless/workspace-core.ts'
import type { Ledger } from '../cli/fearless/ledger.ts'
import { ChampionPicker } from './ChampionPicker'
import { SeriesLedger } from './SeriesLedger'
import { reviveInput, type SerializedInput } from './workspace-input'
import { BlindView, RecordedView } from './ComparisonViews'
import { recordedSummary } from './recorded-summary'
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

type CompletedComparison = { request: CompareRequest; data: BlindComparison; key: string }

function comparisonHeadline(plans: BlindComparison['plans']) {
  const blocked = plans.filter(({ before }) => !before.available)
  const available = plans.filter(({ before }) => before.available)
  if (blocked.length === 0) return 'All plans are open.'
  if (available.length === 0) return 'All plans are blocked.'
  if (blocked.length === 1 && available.length === 1) {
    const open = available[0]
    return `Plan ${blocked[0].before.plan.id} is blocked. Plan ${open.before.plan.id} ${open.originalAvailable ? 'stays open' : 'opens up'}.`
  }
  return `${blocked.length} ${blocked.length === 1 ? 'plan is' : 'plans are'} blocked. ${available.length} ${available.length === 1 ? 'is' : 'are'} open.`
}

function Results({ comparison, setup, stale }: { comparison: CompletedComparison; setup: DraftSetup; stale: boolean }) {
  const { request, data } = comparison
  const [revealed, setRevealed] = useState(false)
  const [recorded, setRecorded] = useState<RecordedComparison>()
  const [revealError, setRevealError] = useState<string>()
  const [revealPending, setRevealPending] = useState(false)
  const activeReveal = useRef<AbortController>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  function showBlind() {
    activeReveal.current?.abort()
    activeReveal.current = null
    setRevealPending(false)
    setRevealError(undefined)
    setRevealed(false)
  }

  function reveal() {
    if (recorded) {
      setRevealed(true)
      return
    }
    if (activeReveal.current) return
    const controller = new AbortController()
    activeReveal.current = controller
    setRevealPending(true)
    setRevealError(undefined)
    void load<RecordedComparison>('recorded', controller.signal, request).then((result) => {
      if (controller.signal.aborted) return
      activeReveal.current = null
      setRevealPending(false)
      if (result.data) {
        setRecorded(result.data)
        setRevealed(true)
      } else setRevealError(result.message)
    })
  }

  useEffect(() => () => activeReveal.current?.abort(), [])
  useEffect(() => {
    const current = heading.current
    if (!current) return
    current.focus({ preventScroll: true })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    current.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' })
  }, [])

  const summary = revealed && recorded ? recordedSummary(recorded, data) : undefined

  return <section className={'result-area' + (summary ? ' result-recorded' : '')} aria-labelledby="results-title">
    <header className="results-head">
      <p className="result-kicker">Game {request.targetGame} {summary ? 'recorded outcome' : 'pre-draft outcome'}</p>
      <h2 id="results-title" ref={heading} tabIndex={-1}>{summary?.title ?? comparisonHeadline(data.plans)}</h2>
      <p className="result-summary">
        {summary ? summary.detail : <>
          {data.edit.locks.map((lock) => lock.champion).join(', ')} locked for both teams from Game {request.edit.gameNumber}, slot {request.edit.slot}.
          {data.edit.freed.length > 0 && <> The swap frees {data.edit.freed.join(', ')}.</>}
        </>}
        {stale && <span className="previous-result"> · Previous comparison</span>}
      </p>
    </header>
    <nav className="view-switch" aria-label="Draft analysis view">
      <button type="button" aria-pressed={!revealed} onClick={showBlind}>Blind pre-draft</button>
      <button type="button" aria-pressed={revealed} aria-busy={revealPending} onClick={reveal}>Reveal recorded draft</button>
    </nav>
    {revealed && recorded
      ? <>
          <RecordedView data={recorded} blind={data} target={request.targetGame} team={setup.team} />
          <ReferenceFooter reference={recorded.reference} sample={isFictionalSeries(request.seriesId)} />
        </>
      : <>
          {revealError && <LoadError message={revealError} retry={reveal} />}
          <BlindView data={data} setup={setup} target={request.targetGame} />
          <ReferenceFooter reference={data.reference} sample={isFictionalSeries(request.seriesId)} />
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

function Editor({ setup, selection, example, ledger }: { setup: DraftSetup; selection: Selection; example?: ExampleCase; ledger: Ledger }) {
  const sample = isFictionalSeries(selection.seriesId)
  const [pick, setPick] = useState(example ? example.edit.gameNumber + ':' + example.edit.slot : '')
  const [replacement, setReplacement] = useState(example?.edit.champion ?? '')
  const [plans, setPlans] = useState(() => example?.plans ?? [emptyPlan(0), emptyPlan(1)])
  const [comparison, setComparison] = useState<CompletedComparison>()
  const [compareError, setCompareError] = useState<string>()
  const [submitted, setSubmitted] = useState(false)
  const [editedSinceComparison, setEditedSinceComparison] = useState(false)
  const compareRequest = useRef<AbortController>(null)
  const [expanded, setExpanded] = useState(true)
  const selectedPick = setup.picks.find(({ gameNumber, slot }) => gameNumber + ':' + slot === pick)

  useEffect(() => () => compareRequest.current?.abort(), [])

  function markEdited() {
    compareRequest.current?.abort()
    compareRequest.current = null
    setSubmitted(false)
    setCompareError(undefined)
    setEditedSinceComparison(true)
  }

  function changePlans(next: Plan[]) {
    setPlans(next)
    markEdited()
  }

  function updatePlan(index: number, patch: Partial<Plan>) {
    changePlans(plans.map((plan, i) => i === index ? { ...plan, ...patch } : plan))
  }

  function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedPick || compareRequest.current) return
    const request: CompareRequest = {
      ...selection,
      edit: { gameNumber: selectedPick.gameNumber, slot: selectedPick.slot, champion: replacement },
      plans,
    }
    const key = JSON.stringify(request)
    if (comparison?.key === key) {
      setEditedSinceComparison(false)
      setCompareError(undefined)
      return
    }

    const controller = new AbortController()
    compareRequest.current = controller
    setSubmitted(true)
    setCompareError(undefined)
    void load<BlindComparison>('blind', controller.signal, request).then((result) => {
      if (controller.signal.aborted) return
      compareRequest.current = null
      setSubmitted(false)
      if (result.data) {
        setComparison({ request, data: result.data, key })
        setEditedSinceComparison(false)
      } else setCompareError(result.message)
    })
  }

  return <>
    <SeriesLedger original={ledger} edited={comparison?.data.ledger} stale={editedSinceComparison} />
    <section className="panel workspace" aria-labelledby="workspace-title">
      <header className="panel-head">
        <div>
          <h2 id="workspace-title">{setup.team} <span className="versus">vs</span> {setup.opponent}</h2>
          <p>Game {selection.targetGame} comparison{setup.patch && ' · Patch ' + setup.patch}</p>
        </div>
        {comparison && <button className="secondary-button" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide editor' : 'Edit scenario'}</button>}
      </header>
      {expanded && <form onSubmit={compare}>
        <div className="edit-fields">
          <label>Earlier pick
            <select aria-label="Earlier pick" required value={pick} onChange={(event) => { setPick(event.target.value); markEdited() }}>
              <option value="">Choose a pick</option>
              {setup.picks.map((item) => {
                const key = item.gameNumber + ':' + item.slot
                return <option value={key} key={key}>G{item.gameNumber} · Slot {item.slot} · {item.champion} · {item.player ?? item.teamName}</option>
              })}
            </select>
          </label>
          <ChampionPicker label="Replacement champion" champions={setup.champions} value={replacement} onChange={(value) => {
            setReplacement(value)
            markEdited()
          }} />
        </div>
        {!sample && setup.championCatalog === 'dataset-observed' && <p className="field-note">Champion suggestions come from the GRID dataset. A local Data Dragon list enables patch-specific names.</p>}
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
                  <ChampionPicker label="Champion" champions={setup.champions} value={slot.champion} onChange={(champion) => update({ champion })} />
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
          <button type="submit" className="primary-button" aria-busy={submitted} aria-disabled={submitted}>Compare plans</button>
        </div>
      </form>}
      {!expanded && comparison && <p className="field-note">Game {comparison.request.edit.gameNumber} slot {comparison.request.edit.slot} · {comparison.data.edit.originalChampion} → {comparison.request.edit.champion}</p>}
    </section>
    {compareError && <LoadError message={compareError} />}
    {comparison && <Results key={comparison.key} comparison={comparison} setup={setup} stale={editedSinceComparison} />}
  </>
}

function Setup({ selection, example, version }: { selection: Selection; example?: ExampleCase; version: number }) {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<{ key: string; selection: Selection; example?: ExampleCase; setup: DraftSetup; ledger: Ledger }>()
  const [failure, setFailure] = useState<{ key: string; message: string }>()
  const requestKey = JSON.stringify([selection, version, attempt])
  const pending = loaded?.key !== requestKey && failure?.key !== requestKey
  const [noticeKey, setNoticeKey] = useState<string>()

  useEffect(() => {
    const controller = new AbortController()
    void load<SerializedInput>('workspace', controller.signal, selection).then((value) => {
      if (controller.signal.aborted) return
      if (!value.data) {
        setFailure({ key: requestKey, message: value.message })
        return
      }
      try {
        const input = reviveInput(value.data)
        setLoaded({ key: requestKey, selection, example, setup: setupFromInput(input), ledger: ledgerFromInput(input) })
      } catch (error) {
        setFailure({ key: requestKey, message: error instanceof Error ? error.message : 'Draft setup could not be evaluated.' })
      }
    })
    return () => controller.abort()
  }, [selection, example, requestKey])

  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => setNoticeKey(requestKey), 400)
    return () => window.clearTimeout(timer)
  }, [pending, requestKey])

  return <div className="setup-content">
    <p className="setup-notice" role="status">
      {pending && noticeKey === requestKey ? (loaded ? 'Updating draft setup…' : 'Loading earlier picks and team roster…') : ''}
    </p>
    {failure?.key === requestKey && (
      <LoadError message={failure.message} retry={() => setAttempt((current) => current + 1)} />
    )}
    {loaded && (
      <div className="setup-editor" inert={loaded.key !== requestKey} aria-busy={pending}>
        <Editor key={loaded.key} setup={loaded.setup} selection={loaded.selection} example={loaded.example} ledger={loaded.ledger} />
      </div>
    )}
  </div>
}

function SeriesPicker({ series, example }: { series: SeriesOption[]; example?: ExampleCase }) {
  const [search, setSearch] = useState('')
  const [selection, setSelection] = useState<Selection>()
  const [version, setVersion] = useState(0)
  const [prefill, setPrefill] = useState<ExampleCase>()
  const chosen = series.find(({ id }) => id === selection?.seriesId)
  const session = chosen?.sessions.find(({ number }) => number === selection?.session)
  const sessionDefault = (seriesId: string, value: SeriesOption['sessions'][number], teamId = value.teams[0].id) => ({
    seriesId, session: value.number, teamId, targetGame: isFictionalSeries(seriesId) && value.targets.includes(4)
      ? 4 : value.targets.includes(3) ? 3 : value.targets[0],
  })
  const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const filtered = series.filter((item) => {
    const searchable = [item.id, item.event, item.stage, item.date, ...item.sessions.flatMap(({ teams }) => teams.map(({ name }) => name))]
      .join(' ').toLowerCase()
    return terms.every((term) => searchable.includes(term))
  })
  const options = chosen && !filtered.includes(chosen) ? [chosen, ...filtered] : filtered
  const exampleAvailable = example && series.some((item) => item.id === example.selection.seriesId
    && item.sessions.some(({ number, targets, teams }) =>
      number === example.selection.session && targets.includes(example.selection.targetGame)
      && teams.some(({ id }) => id === example.selection.teamId)))

  function select(next: Selection | undefined) {
    setPrefill(undefined)
    setSelection(next)
  }

  return <>
    <section className="panel series-picker" aria-labelledby="series-title">
      <header className="panel-head">
        <div><h2 id="series-title">Series setup</h2><p>Choose the match, planning team, and game you want to prepare for.</p></div>
        {exampleAvailable && <button className="secondary-button" type="button" onClick={() => {
          setSearch('')
          setPrefill(example)
          setVersion((current) => current + 1)
          setSelection(example.selection)
        }}>{example.label}</button>}
      </header>
      <div className="series-fields">
        <div className="series-find">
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
        </div>
        <div className="series-details">
          {selection && chosen && chosen.sessions.length > 1 && <label>Session
            <select aria-label="Session" value={selection.session} onChange={(event) => {
              const value = chosen.sessions.find(({ number }) => number === Number(event.target.value))
              if (value) select(sessionDefault(chosen.id, value))
            }}>
              {chosen.sessions.map(({ number }) => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>}
          <label>Planning team
            <select aria-label="Planning team" disabled={!selection} value={selection?.teamId ?? ''} onChange={(event) => { if (selection) select({ ...selection, teamId: event.target.value }) }}>
              {!selection && <option value="">Choose a series first</option>}
              {session?.teams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label>Target game
            <select aria-label="Target game" disabled={!selection} value={selection?.targetGame ?? ''} onChange={(event) => { if (selection) select({ ...selection, targetGame: Number(event.target.value) }) }}>
              {!selection && <option value="">Choose a series first</option>}
              {session?.targets.map((number) => <option key={number} value={number}>Game {number}</option>)}
            </select>
          </label>
        </div>
      </div>
    </section>
    {selection && <Setup selection={selection} version={version} example={prefill} />}
  </>
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('fearless-theme', next)
    } catch {
      // The toggle still works when storage is disabled.
    }
  }

  const [series, setSeries] = useState<Load<SeriesOption[]>>()
  const [example, setExample] = useState<ExampleCase>()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    void load<SeriesOption[]>('series', controller.signal).then((value) => {
      if (!controller.signal.aborted) setSeries(value)
    })
    void load<ExampleCase | null>('example', controller.signal).then((value) => {
      if (!controller.signal.aborted) setExample(value.data ?? undefined)
    })
    return () => controller.abort()
  }, [attempt])

  return <>
    <header className="masthead">
      <div className="shell brand">
        <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span className="brand-name">Fearless<span> / Draft Lab</span></span>
        <span className="brand-game">League of Legends</span>
        <button type="button" className="theme-toggle" aria-pressed={theme === 'dark'} onClick={toggleTheme}>Dark mode</button>
      </div>
    </header>
    <main className="shell">
      <section className="hero" aria-labelledby="workspace-heading">
        <div>
          <h1 id="workspace-heading">Draft workspace</h1>
          <p>Change one pick. See what it opens up for the next game.</p>
        </div>
      </section>
      {!series ? <Loading>Loading the local series catalog…</Loading>
        : series.data ? <SeriesPicker series={series.data} example={example} />
        : <LoadError message={series.message} retry={() => { setSeries(undefined); setAttempt(attempt + 1) }} />}
    </main>
  </>
}

export default App
