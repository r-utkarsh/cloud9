import type { BlindComparison, DraftSetup, RecordedComparison } from '../cli/fearless/workspace-types.ts'
import type { DenialEvidence, ResponseEvaluation, ResponseFinding } from '../cli/fearless/plans.ts'

function planName({ id, label }: { id: string; label: string }) {
  const name = 'Plan ' + id
  return label === name ? name : name + ' · ' + label
}

function Badge({ label, tone }: { label: string; tone: 'teal' | 'red' | 'muted' }) {
  return <span className={'badge ' + tone}>{label}</span>
}

function Evidence({ value, opponent }: { value: DenialEvidence; opponent: string }) {
  const { earlierBans, opponentPriorUsage, opponentZeroUsage, opponentMissingHistory } = value
  const anyHistory = opponentPriorUsage.length > 0 || opponentZeroUsage.length > 0
  return (
    <dl className="evidence">
      <div>
        <dt>Earlier bans</dt>
        <dd>{earlierBans.length ? earlierBans.map((ban) => (
          <span className="evidence-line" key={ban.gameNumber + ':' + ban.slot}>
            G{ban.gameNumber} · Slot {ban.slot} · {ban.teamName}
            <span className={'ban-owner ' + (ban.byOpponent ? 'opponent' : '')}>{ban.byOpponent ? 'Opponent' : 'Own team'}</span>
          </span>
        )) : 'None in Games 1–2'}</dd>
      </div>
      <div>
        <dt>{opponent} familiarity</dt>
        <dd>
          {opponentPriorUsage.length
            ? opponentPriorUsage.map((usage) => usage.player + ' ' + usage.count + '/' + usage.games).join(' · ')
            : anyHistory ? '0 observed games' : 'Unknown'}
          {(opponentZeroUsage.length > 0 || opponentMissingHistory.length > 0) && (
            <details className="history">
              <summary>Full player history</summary>
              {opponentZeroUsage.length > 0 && (
                <p>Zero observed · {opponentZeroUsage.map((usage) => usage.player + ' 0/' + usage.games).join(' · ')}</p>
              )}
              {opponentMissingHistory.length > 0 && <p>Unknown · {opponentMissingHistory.join(', ')}</p>}
            </details>
          )}
        </dd>
      </div>
    </dl>
  )
}

export function BlindView({ data, setup, target }: { data: BlindComparison; setup: DraftSetup; target: number }) {
  const { locks, freed } = data.edit
  const blocked = data.plans.filter(({ before }) => !before.available)
  return (
    <>
      <div className="mode-note">
        <span className="mode-marker" aria-hidden="true" />
        <div><strong>Game {target} is hidden</strong><p>Availability uses earlier-game lockouts. Repair evidence also uses pre-series player history.</p></div>
        {data.opponentFirstPick && <span className="side-note">{setup.opponent} first pick <small>Game {target} side metadata</small></span>}
      </div>

      <div className="analysis-grid">
        <section className="panel lockout" aria-labelledby="lockout-title">
          <header className="panel-head"><p className="eyebrow">Lockout source</p><Badge label="Locked" tone="red" /></header>
          <h2 id="lockout-title">{locks.map((lock) => lock.champion).join(', ')}</h2>
          {locks.map((lock) => (
            <p key={lock.champion} className="lock-source">Game {lock.gameNumber} · Slot {lock.slot} · {lock.teamName}</p>
          ))}
          <dl className="lock-facts">
            {locks.map((lock) => (
              <div key={lock.champion}><dt>Edited pick</dt><dd>{lock.player ? lock.player + ' · ' : ''}{data.edit.originalChampion} → {lock.champion}</dd></div>
            ))}
            {blocked.length > 0 && <div><dt>Blocked plans</dt><dd>{blocked.map(({ before }) => planName(before.plan)).join(', ')}</dd></div>}
            {freed.length > 0 && <div><dt>Freed by edit</dt><dd className="freed">{freed.join(', ')}</dd></div>}
          </dl>
          <p className="lock-foot">Under hard Fearless, a champion picked in a completed game is locked for both teams.</p>
        </section>

        <section className="panel repairs" aria-labelledby="repairs-title">
          <header className="panel-head">
            <div><h2 id="repairs-title">Repair options</h2><p>Single-champion replacements based on prior player history.</p></div>
          </header>
          {data.repairs.length === 0 && <p className="panel-foot">{blocked.length ? 'No available single-slot replacements were found in prior player history.' : 'All plans remain available after the edit.'}</p>}
          {data.repairs.map(({ before, evidence, freedByEdit, priorCount, priorGames, player, planId }) => (
            <article className="repair" key={before.plan.id}>
              <div className="repair-head">
                <div>
                  <h3>{before.plan.slots.map((slot) => slot.champion).join(' + ')}</h3>
                  <p>Plan {planId} · {player} · {priorCount}/{priorGames} prior games {freedByEdit && <span className="freed">· Freed by edit</span>}</p>
                </div>
                <Badge label={before.available ? 'Available' : 'Blocked'} tone={before.available ? 'teal' : 'red'} />
              </div>
              {!before.available && <p className="blocked-detail">Still locked: {before.slots.filter((slot) => !slot.available).map(({ slot }) => slot.champion).join(', ')}</p>}
              <Evidence value={evidence} opponent={setup.opponent} />
            </article>
          ))}
          <p className="panel-foot">Earlier bans are warning signs. Prior counts describe familiarity across the available history.</p>
        </section>
      </div>

      <section className="plans" aria-labelledby="plans-title">
        <h2 id="plans-title">Original plans</h2>
        <div className="plan-grid">
          {data.plans.map(({ before, originalAvailable, evidence }) => (
            <article className="panel plan" key={before.plan.id}>
              <div className="panel-head"><p className="eyebrow">{planName(before.plan)}</p><Badge label={before.available ? 'Available' : 'Blocked'} tone={before.available ? 'teal' : 'red'} /></div>
              <h3>{before.plan.slots.map((slot) => slot.champion).join(' + ')}</h3>
              <ul className="plan-lineup">
                {before.slots.map(({ slot, priorCount, priorGames }) => (
                  <li key={slot.player}>
                    <span>{slot.player} · {slot.role} · {slot.champion}</span>
                    {priorGames > 0 && <span className="lineup-count" title="Prior games">{priorCount}/{priorGames}</span>}
                  </li>
                ))}
              </ul>
              <p>Original draft: {originalAvailable ? 'available' : 'blocked'} · After edit: {before.available ? 'available' : 'blocked'}</p>
              {before.slots.flatMap(({ lockedBy }) => lockedBy ? [
                <p key={lockedBy.champion} className="blocked-detail">{lockedBy.champion} locked by {lockedBy.teamName} · G{lockedBy.gameNumber} slot {lockedBy.slot}{lockedBy.edited ? ' · Edited pick' : ''}</p>
              ] : [])}
              <details className="plan-evidence">
                <summary>Champion evidence</summary>
                {evidence.map((value) => <div className="plan-champion" key={value.champion}><h4>{value.champion}</h4><Evidence value={value} opponent={setup.opponent} /></div>)}
              </details>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

const verdicts = {
  'blocked-before-draft': 'Blocked before draft',
  denied: 'Denied',
  'assignment-mismatch': 'Assignment mismatch',
  'not-denied': 'Survives',
  undetermined: 'Undetermined',
} as const

function findingText({ slot, action, outcome }: ResponseFinding) {
  const at = action ? ' · Slot ' + action.slot : ''
  switch (outcome) {
    case 'secured': return slot.champion + ' picked by ' + action?.player + at
    case 'denied-by-opponent-ban':
    case 'denied-by-plan-team-ban': return slot.champion + ' banned by ' + action?.teamName + at
    case 'denied-by-opponent-pick': return slot.champion + ' picked by ' + (action?.player ?? action?.teamName) + ' (' + action?.teamName + ')' + at
    case 'picked-by-plan-team-other-player': return slot.champion + ' assigned to ' + action?.player + ' instead of ' + slot.player + at
    case 'picked-by-plan-team-player-unknown': return slot.champion + ' picked by ' + action?.teamName + ' · Player unknown' + at
    case 'untouched': return slot.champion + ' untouched'
    case 'undetermined': return slot.champion + ' undetermined in the legal prefix'
  }
}

function ResponseRows({ results, original, plans }: { results: ResponseEvaluation[]; original?: boolean; plans: BlindComparison['plans'] }) {
  return results.map(({ plan, verdict, findings, assignment }) => {
    const played = verdict === 'not-denied' && findings.every(({ outcome }) => outcome === 'secured')
    const tone = verdict === 'not-denied' ? 'teal' : verdict === 'undetermined' ? 'muted' : 'red'
    return (
      <article className="response-row" key={plan.id}>
        <div className="repair-head">
          <div>
            <p className="eyebrow">{original ? planName(plan) : 'Plan ' + plan.id.split('-')[0]}</p>
            <h3>{plan.slots.map((slot) => slot.champion).join(' + ')}</h3>
          </div>
          <Badge label={played ? 'Played as planned' : verdict === 'not-denied' && assignment === 'unknown' ? 'Assignment unknown' : verdicts[verdict]} tone={tone} />
        </div>
        <ul className="findings">
          {verdict === 'blocked-before-draft' && plans.find(({ before }) => before.plan.id === plan.id.split('-')[0])?.before.slots
            .flatMap(({ lockedBy }) => lockedBy && plan.slots.some((slot) => slot.champion === lockedBy.champion) ? [
              <li key={lockedBy.champion}>{lockedBy.champion} locked by {lockedBy.teamName} · G{lockedBy.gameNumber} slot {lockedBy.slot}</li>,
            ] : [])}
          {findings.filter((finding) => verdict !== 'blocked-before-draft' || finding.outcome !== 'untouched').map((finding) => (
            <li key={finding.slot.champion}>{findingText(finding)}</li>
          ))}
        </ul>
      </article>
    )
  })
}

export function RecordedView({ data, blind, target, team }: { data: RecordedComparison; blind: BlindComparison; target: number; team: string }) {
  return (
    <>
      <div className="mode-note reveal-note">
        <span className="mode-marker" aria-hidden="true" />
        <div>
          <strong>Recorded Game {target} revealed</strong>
          <p>The historical picks and bans are replayed in order under the edited earlier-game lockouts.</p>
        </div>
        <span className="side-note">{data.actionsChecked}/{data.actions.length} legal actions
          {data.firstConflictSlot && <small>Reference only from slot {data.firstConflictSlot}</small>}
        </span>
      </div>
      <div className="analysis-grid recorded-grid">
        <section className="panel responses" aria-labelledby="outcomes-title">
          <h2 id="outcomes-title">What survives the draft</h2>
          <p>Survives means the recorded draft left the required champions available to {team} or gave them to the planned players.</p>
          <h3 className="group-label">Repair outcomes</h3>
          <ResponseRows results={data.repairs} plans={blind.plans} />
          {data.repairs.length === 0 && <p>No repair candidates.</p>}
          <h3 className="group-label">Original plans</h3>
          <ResponseRows results={data.plans} plans={blind.plans} original />
        </section>

        <section className="panel draft" aria-labelledby="draft-title">
          <h2 id="draft-title">Recorded Game {target}</h2>
          <table>
            <thead><tr><th scope="col">Slot</th><th scope="col">Team</th><th scope="col">Action</th><th scope="col">Champion</th></tr></thead>
            <tbody>{data.actions.map((action) => (
              <tr key={action.slot} className={data.firstConflictSlot && action.slot >= data.firstConflictSlot ? 'reference-row' : undefined}>
                <td>{action.slot}</td>
                <td><span className={'team-dot ' + (action.metaSide ?? '')} aria-label={action.metaSide} />{action.teamName}</td>
                <td>{action.kind === 'pick' ? 'Pick' : 'Ban'}</td>
                <td>{action.champion}{action.player && <small>{action.player}</small>}</td>
              </tr>
            ))}</tbody>
          </table>
        </section>
      </div>
    </>
  )
}
