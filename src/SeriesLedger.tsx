import { useState } from 'react'
import type { Ledger, TeamPools } from '../cli/fearless/ledger.ts'
import './SeriesLedger.css'

type Section = 'pools' | 'bans' | 'board'

function PoolTeam({ pool, label, minGames }: { pool: TeamPools; label: string; minGames: number }) {
  return <section className="ledger-team" aria-label={label + ' remaining pools'}>
    <header className="ledger-team-heading">
      <div><p className="eyebrow">{label}</p><h3>{pool.team.name}</h3></div>
      <span>{pool.remaining}/{pool.comfort} open</span>
    </header>
    {pool.players.length === 0 && <p className="ledger-note">No player history is available for this team.</p>}
    {pool.players.map((player, index) => (
      <details className="ledger-player" key={player.playerId} open={index === 0}>
        <summary>
          <span><strong>{player.player}</strong>{player.role && <small>{player.role}</small>}</span>
          <span>{player.remaining}/{player.comfort.length} open</span>
        </summary>
        <p className="ledger-note">{player.games} prior games{player.thin && player.games > 0 ? ' · Small sample' : ''}</p>
        {player.comfort.length === 0 ? <p className="ledger-note">No champions with at least {minGames} prior games.</p>
          : <ul className="pool-entries">
            {player.comfort.map((entry) => (
              <li key={entry.champion} className={entry.lockedBy ? 'pool-locked' : undefined}>
                <div><strong>{entry.champion}</strong><span className="ledger-count">{entry.count}/{player.games}</span></div>
                <small>
                  {entry.lockedBy && <span className="pool-lock">Locked · G{entry.lockedBy.gameNumber} slot {entry.lockedBy.slot} · {entry.lockedBy.teamName}</span>}
                  {entry.lastPlayedAt && <span>Last played {entry.lastPlayedAt.slice(0, 10)}{entry.lastPatch ? ' · Patch ' + entry.lastPatch : ''}</span>}
                </small>
              </li>
            ))}
          </ul>}
      </details>
    ))}
  </section>
}

function BanPanel({ ledger }: { ledger: Ledger }) {
  const opponent = ledger.pools[1]
  const opposingBans = ledger.banPressure.filter(({ teamId }) => teamId === opponent.team.id)
  const repeated = opposingBans.filter(({ repeated }) => repeated)
  const shown = repeated.length ? repeated : opposingBans.slice(0, 5)
  return <div className="ledger-columns" id="ledger-bans">
    <section className="ledger-team" aria-labelledby="ban-pressure-heading">
      <header className="ledger-team-heading"><h3 id="ban-pressure-heading">{opponent.team.name} ban pressure</h3></header>
      <p className="ledger-note">Observed bans across {ledger.board.length} earlier {ledger.board.length === 1 ? 'game' : 'games'}. First-phase bans are marked separately.</p>
      {!repeated.length && <p className="ledger-note">{shown.length ? 'No bans repeated. Showing earlier bans.' : 'No opponent bans recorded yet.'}</p>}
      <ul className="ledger-ban-list">
        {shown.map((entry) => (
          <li key={entry.champion}>
            <div><strong>{entry.champion}</strong><span className="ledger-count">{entry.games.length}/{ledger.board.length} games</span></div>
            <p>Banned in {entry.games.map((game) => 'G' + game).join(', ')}{entry.locked ? ' · Already locked' : ''}</p>
            <p>First phase: {entry.firstPhaseGames.length ? entry.firstPhaseGames.map((game) => 'G' + game).join(', ') : 'none'}</p>
            {entry.target && <p>{entry.target.player} played it in {entry.target.count}/{entry.target.games} prior games.</p>}
          </li>
        ))}
      </ul>
    </section>
    <section className="ledger-team" aria-labelledby="ban-targets-heading">
      <header className="ledger-team-heading"><h3 id="ban-targets-heading">Candidate bans</h3></header>
      <p className="ledger-note">Ranked by the opponent’s historical use of still-open comfort champions. A ban removes the option for both teams in Game {ledger.targetGame}.</p>
      {ledger.banTargets.length === 0 && <p className="ledger-note">No open opponent comfort picks meet the history threshold.</p>}
      <ul className="ledger-ban-list">
        {ledger.banTargets.map((entry) => (
          <li key={entry.champion}>
            <div><strong>{entry.champion}</strong><span className="ledger-count">{entry.affected.length}/{opponent.remaining} open options</span></div>
            {entry.affected.map((player) => (
              <p key={player.player}>{player.player}{player.role ? ' · ' + player.role : ''} · {player.count}/{player.games} prior games · {player.remainingBefore - 1} comfort picks left after ban</p>
            ))}
            {entry.ownShare > 0 && <p>Also in your team’s prior history.</p>}
          </li>
        ))}
      </ul>
    </section>
  </div>
}

function SeriesBoard({ ledger }: { ledger: Ledger }) {
  return <div id="ledger-board">
    <p className="ledger-note">Picks from earlier games are locked for both teams.</p>
    {ledger.board.length === 0 && <p className="ledger-note">There are no earlier drafts yet.</p>}
    <div className="ledger-board">
      {ledger.board.map((game) => (
        <section className="ledger-team board-game" key={game.gameNumber}>
          <header className="ledger-team-heading"><h3>Game {game.gameNumber}</h3>{game.patch && <span>Patch {game.patch}</span>}</header>
          {game.teams.map((team) => (
            <div className="board-team" key={team.teamId}>
              <h4>{team.teamName}</h4>
              <ul>{team.picks.map((pick) => (
                <li key={pick.slot}><span className="ledger-count">{pick.slot}</span><strong>{pick.champion}</strong>{pick.player && <small>{pick.player}</small>}</li>
              ))}</ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  </div>
}

export function SeriesLedger({ original, edited, stale }: { original: Ledger; edited?: Ledger; stale: boolean }) {
  const [section, setSection] = useState<Section>('pools')
  const [useEdited, setUseEdited] = useState(true)
  const ledger = useEdited && edited ? edited : original
  return <section className="series-ledger" aria-labelledby="series-ledger-title">
    <header className="ledger-header">
      <div>
        <p className="result-kicker">Game {ledger.targetGame} preparation</p>
        <h2 id="series-ledger-title">Series ledger</h2>
        <p className="ledger-note">{ledger.locked.length} locked champions across {ledger.board.length} earlier {ledger.board.length === 1 ? 'draft' : 'drafts'}{ledger.patch ? ' · Patch ' + ledger.patch : ''}.</p>
      </div>
      <a className="secondary-button" href="#workspace-title">Edit and compare plans</a>
    </header>
    {edited && <div className="ledger-scenarios" role="group" aria-label="Ledger scenario">
      <button type="button" className="secondary-button" aria-pressed={!useEdited} onClick={() => setUseEdited(false)}>Original draft</button>
      <button type="button" className="secondary-button" aria-pressed={useEdited} onClick={() => setUseEdited(true)}>{stale ? 'Previous edit' : 'After edit'}</button>
    </div>}
    <nav className="view-switch ledger-nav" aria-label="Series ledger sections">
      <button type="button" aria-pressed={section === 'pools'} onClick={() => setSection('pools')}>Remaining pools</button>
      <button type="button" aria-pressed={section === 'bans'} onClick={() => setSection('bans')}>Ban pressure</button>
      <button type="button" aria-pressed={section === 'board'} onClick={() => setSection('board')}>Earlier drafts</button>
    </nav>
    {section === 'pools' && <div id="ledger-pools">
      <p className="ledger-note ledger-method">Comfort picks are champions a player used at least {ledger.minGames} times before the series. Counts show familiarity, not likelihood.</p>
      <div className="ledger-columns">
        <PoolTeam key={ledger.pools[0].team.id} pool={ledger.pools[0]} label="Planning team" minGames={ledger.minGames} />
        <PoolTeam key={ledger.pools[1].team.id} pool={ledger.pools[1]} label="Opponent" minGames={ledger.minGames} />
      </div>
    </div>}
    {section === 'bans' && <BanPanel ledger={ledger} />}
    {section === 'board' && <SeriesBoard ledger={ledger} />}
  </section>
}
