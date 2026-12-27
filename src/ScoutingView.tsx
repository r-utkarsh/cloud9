import { useEffect, useState } from 'react'
import type { ScoutGame, ScoutQuery, ScoutReport } from '../cli/fearless/scouting.ts'
import type { GameDraft } from '../cli/fearless/types.ts'
import { load, type Load } from './workspace-client'

export interface StudyContext {
  query?: ScoutQuery
  drafts: Pick<GameDraft, 'gameNumber' | 'patch' | 'issues' | 'sideCheck' | 'status'>[]
  actions: number
  issueCount: number
  reference?: { matched: number; compared: number }
}

type Metric = { label: string; value: 'comfort' | 'occasional' | 'new' | 'unknown'; phase?: 'firstPhase' | 'secondPhase' }
const rows: Metric[] = [
  { label: 'Comfort picks', value: 'comfort' },
  { label: 'Played once before', value: 'occasional' },
  { label: 'New to player', value: 'new' },
  { label: 'History unavailable', value: 'unknown' },
  { label: 'First phase · comfort', value: 'comfort', phase: 'firstPhase' },
  { label: 'First phase · new', value: 'new', phase: 'firstPhase' },
  { label: 'Second phase · comfort', value: 'comfort', phase: 'secondPhase' },
  { label: 'Second phase · new', value: 'new', phase: 'secondPhase' },
]
const percent = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 1 })

function ShiftTable({ before, result, opponent }: { before: string; result?: Load<ScoutReport>; opponent: string }) {
  const report = result?.data
  const message = result?.message
  const samples = [report?.opponent.early, report?.opponent.late, report?.baseline.early, report?.baseline.late]
  const league = report?.league ?? 'League'
  const labels = [opponent, opponent, league, league]
  return <>
    <p className="ledger-note ledger-method">Historical drafts before {(report?.before ?? before).slice(0, 10)}. The league columns pool both teams in eligible games. Comfort means at least two previous games on that champion before each series. First phase covers pick slots through 12.</p>
    <div className="ledger-method shift-status">
      <p className="ledger-note" aria-hidden={message ? true : undefined}>Opponent rates require at least five games in each group. League rates remain visible.</p>
      {message && <p className="ledger-note" role="status">{message}</p>}
    </div>
    <div className="pick-value-wrap" tabIndex={report ? 0 : undefined} role="region" aria-label="Game 3 and later draft shifts">
      <table className="pick-value-table shift-table">
        <thead><tr><th scope="col">Pick patterns{!result && <small role="status">Loading…</small>}</th>{samples.map((sample, index) => (
          <th key={index} scope="col">
            <span className="shift-sample-label">{labels[index]}</span>
            <small>{index % 2 ? 'Game 3+' : 'Games 1–2'}<span className="shift-sample-size">{sample && ` ${sample.games} team games`}</span></small>
          </th>
        ))}</tr></thead>
        <tbody>{rows.map(({ label, value, phase }) => <tr key={label}>
          <th scope="row">{label}</th>
          {samples.map((sample, index) => {
            if (!sample) return <td key={index}>
              <span className={message ? undefined : 'shift-placeholder'} aria-hidden="true">{message ? '—' : '\u00a0'}<small>&nbsp;</small></span>
            </td>
            const counts = phase ? sample[phase] : undefined
            const total = counts?.total ?? sample.firstPhase.total + sample.secondPhase.total
            const count = phase && (value === 'comfort' || value === 'new') ? sample[phase][value] : sample[value]
            const thin = index < 2 && sample.games < 5
            return <td key={index}>{total && !thin ? <>{percent.format(count / total)}<small>{count}/{total} picks</small></>
              : <><small>{thin ? 'Small sample' : 'No games'}</small><span aria-hidden="true">&nbsp;</span></>}</td>
          })}
        </tr>)}</tbody>
      </table>
    </div>
  </>
}

function GamesEvidence({ label, games }: { label: string; games?: ScoutGame[] }) {
  return <details className="ledger-player" inert={!games}>
    <summary><strong>{label}</strong><span>{games ? `${games.length} games` : '—'}</span></summary>
    {games && (games.length ? <ul className="ledger-ban-list">{[...games].reverse().map((game) => (
      <li key={[game.seriesId, game.session, game.gameNumber].join(':')}>
        <strong>Game {game.gameNumber} · {game.date ?? 'Date unavailable'}</strong>
        <p>{game.event || 'Event unavailable'} · Series {game.seriesId} · Session {game.session}{game.patch ? ' · Patch ' + game.patch : ''}</p>
        {!!game.reasons.length && <p>{game.reasons.join(' · ')}</p>}
      </li>
    ))}</ul> : <p className="ledger-note">No games in this group.</p>)}
  </details>
}

function OpponentHistory({ before, result, opponent }: { before: string; result?: Load<ScoutReport>; opponent: string }) {
  const report = result?.data
  const summary = report
    ? `${report.league} · ${report.leagueExcluded} ${report.leagueExcluded === 1 ? 'game' : 'games'} excluded across the league`
    : result?.message ?? 'Loading prior draft evidence…'
  return <section className="ledger-team scout-history">
    <h3>{opponent} history</h3>
    <p className="ledger-note scout-history-meta">
      <span>Before {(report?.before ?? before).slice(0, 10)}</span>
      <span role="status">{summary}</span>
    </p>
    <GamesEvidence label="Counted opponent games" games={report?.games.filter((game) => !game.reasons.length)} />
    <GamesEvidence label="Excluded opponent games" games={report?.games.filter((game) => game.reasons.length > 0)} />
  </section>
}

export function ScoutingView({ context, section, opponent }: {
  context: StudyContext; section: 'shift' | 'evidence'; opponent: string;
}) {
  const { opponentId, before, seriesId } = context.query ?? {}
  const key = JSON.stringify([opponentId, before, seriesId])
  const [response, setResponse] = useState<{ key: string; result: Load<ScoutReport> }>()
  const result = response?.key === key ? response.result : undefined

  useEffect(() => {
    if (!opponentId || !before) return
    const controller = new AbortController()
    void load<ScoutReport>('scouting', controller.signal, { opponentId, before, seriesId }).then((value) => {
      if (!controller.signal.aborted) setResponse({ key, result: value })
    })
    return () => controller.abort()
  }, [before, key, opponentId, seriesId])

  return <>
    {section === 'evidence' && <section className="ledger-team">
      <h3>Earlier drafts used for this preparation</h3>
      <p className="ledger-note">{context.drafts.length} drafts · {context.actions} actions · {context.issueCount} reported issues</p>
      {context.drafts.length ? <ul className="ledger-ban-list">{context.drafts.map((game) => (
        <li key={game.gameNumber}>
          <strong>Game {game.gameNumber}{game.patch ? ' · Patch ' + game.patch : ''}</strong>
          {game.status !== 'ok' && <p>Draft status · {game.status}</p>}
          {game.sideCheck === 'conflict' && <p>Draft sides disagree with match metadata.</p>}
          {game.issues.map((issue, index) => <p key={index}>{issue.message}</p>)}
        </li>
      ))}</ul> : <p className="ledger-note">No earlier drafts entered.</p>}
      {!!context.reference?.compared && <p className="ledger-note">Independent draft check · {context.reference.matched}/{context.reference.compared} actions match</p>}
    </section>}
    {!context.query ? <p className="ledger-note">The series needs a history cutoff to show scouting evidence.</p>
      : section === 'shift' ? <ShiftTable before={context.query.before} result={result} opponent={opponent} />
      : <OpponentHistory key={key} before={context.query.before} result={result} opponent={opponent} />}
  </>
}
