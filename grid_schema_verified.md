**DO NOT COMMIT THIS FILE TO A PUBLIC REPO — CONTAINS SMALL GRID LICENSE EXCERPTS FOR LOCAL DEVELOPMENT ONLY.**

## 0. Executive Truth Table

| Scope | Finding |
|---|---|
| [Full Dataset Verified] | Metadata contains 2,081 VALORANT game rows and 1,741 LoL game rows. Invalid flags occur on 98 and 44 rows respectively. |
| [Sampled: 3 series] VALORANT | Both actor and target game positions have x and y in 858/858 kill events and 3,823/3,823 damage events. |
| [Sampled: 3 series] LoL | Both actor and target game positions have x and y in 232/232 kill events. |
| [Sampled: 3 series] VALORANT | 4,027/4,027 supplement records marked in_grid matched an ability event. This is not reverse coverage of all ability events. |
| [Full Dataset Verified] LoL metadata | 569 complete multi-game series-sessions showed no cross-game champion repeats. These include 316 game 3, 79 game 4, and 30 game 5 rows. Zero repeats do not establish tournament rules. |
| [Sampled: 3 series] LoL | No ward-named event type appeared in the sample. Dataset-wide ward coverage is unverified. |
| [Sampled: 3 series] | Per-kill weapon and headshot reliability, draft reconstruction, gold timelines and Operator possession remain unverified. |

**Scope and limitations:** Only the metadata and six series were inspected. Full feed and supplement scans, all requested event categories, full-dataset rates, and an audit of player-name whitespace remain outstanding. Existing detailed sampled event counts below are limited to the three selected series for their game. Direct-position zero counts refer solely to the alternative path, not to missing coordinates.

# Grid schema verification

Data directory: C:\Users\utkar\Documents\stl-hackathon-2026-grid-starter

Inspection uses Python CSV and the installed Node.js Zstandard stream. No raw files are copied.

```python
import os
from pathlib import Path
data_dir = Path(os.environ['STL_DATA_DIR'])
```

## A. Metadata and hygiene

- meta/characters.csv — 184 rows. Columns: title, character_id, name, games_played

- meta/games.csv — 3822 rows. Columns: title, series_id, game_id, game_number, map, patch, started_at, finished, winner_team_id, team1_id, team1_name, team1_side, team1_score, team2_id, team2_name, team2_side, team2_score, session, session_valid

- meta/players.csv — 1102 rows. Columns: title, player_id, name, other_names, latest_team_id, latest_team_name, team_ids, series_count, first_seen, last_seen

- meta/rosters.csv — 38305 rows. Columns: title, series_id, game_id, game_number, team_id, team_name, side, player_id, player_name, character_id, character_name, participation_status, session

- meta/teams.csv — 205 rows. Columns: title, team_id, name, other_names, series_count, events, first_seen, last_seen

- meta/tournaments.csv — 108 rows. Columns: title, tournament_id, tournament_name, event, event_tournament_id, stage, series_count, first_scheduled, last_scheduled

- val/series.csv — 857 rows. Columns: series_id, event, stage, scheduled_start, teams, file, ability_supplement

- lol/series.csv — 745 rows. Columns: series_id, event, stage, scheduled_start, teams, file

### val scope
Cloud9 team names and aliases: [('Cloud9', ''), ('Cloud9 GC', '')]. Distinct series in games metadata: 28.
Game rows: 2081. Dates: 2025-01-16T21:56:54.537Z to 2026-09-03T01:38:10.554Z.
Patches: Counter({'11.00': 303, '10.11': 183, '12.07': 151, '10.07': 127, '12.09': 109, '10.05': 108, '12.08': 105, '10.04': 92, '11.07': 78, '12.02': 75, '11.04': 70, '10.01': 63, '10.09': 61, '12.04': 61, '10.10': 59, '12.01': 53, '12.11': 50, '11.09': 47, '10.06': 38, '12.06': 33, '11.06': 32, '10.08': 31, '12.05': 28, '13.00': 28, '10.00': 27, '10.03': 19, '12.10': 19, '12.03': 14, '13.02': 10, '13.05': 3, '13.01': 2, '13.04': 2})
Invalid game rows: 98
Unfinished game rows: 0
Series with session > 1: 2
Tournament series counts: Counter({'Game Changers LATAM - Split 1 2025': 63, 'Game Changers LATAM - Split 2 2025': 63, 'Game Changers NA - Split 2 2025': 59, 'Game Changers NA - Split 1 2026': 59, 'Game Changers EMEA - Split 2 2026': 51, 'Game Changers NA - Split 1 2025': 48, 'VCT Americas - Stage 1 2025': 42, 'VCT Americas - Stage 2 2025': 42, 'Game Changers LATAM - Split 1 2026': 42, 'Game Changers LATAM - Split 2 2026': 42, 'VALORANT Masters - Masters Toronto': 24, 'VCT Americas - Kickoff 2025': 22, 'Game Changers BR - Split 1 2025': 22, 'Game Changers BR - Split 2 2025': 22, 'Game Changers BR - Split 1 2026': 22, 'Game Changers BR - Split 2 2026': 22, 'Game Changers Championship - 2025': 18, 'Game Changers LATAM - Main Event 2025': 17, 'Game Changers BR - Kickoff 2025': 14, 'Game Changers SEA - Split 2 2025': 14, 'Game Changers BR - Season Finals 2025': 14, 'Game Changers Pacific - 2025': 14, 'Game Changers BR - Kickoff 2026': 14, 'Game Changers NA - Kickoff 2026': 14, 'Game Changers JPN - Split 2 2025': 13, 'Game Changers SEA - Split 1 2025': 10, 'Game Changers NA - Split 2 2026': 9, 'Game Changers EMEA - Split 2 2025': 8, 'Game Changers EMEA - Split 3 2025': 8, 'Game Changers EMEA - Stage 1 2026': 8, 'Game Changers Oceania - 2025': 6, 'Game Changers KR - Split 1 2026': 6, 'Game Changers JPN - Split 1 2026': 6, 'Game Changers JPN - Split 2 2026': 6, 'Game Changers KR - Split 2 2026': 6, 'Game Changers JPN - Split 1 2025': 3, 'Game Changers LATAM - Kickoff 2026': 2, 'Game Changers KR - Split 1 2025': 1, 'Game Changers KR - Split 2 2025': 1})

### lol scope
Cloud9 team names and aliases: [('Cloud9 Kia', '')]. Distinct series in games metadata: 53.
Game rows: 1741. Dates: 2025-01-15T08:09:43.120Z to 2026-10-13T00:26:24.783Z.
Patches: Counter({'15.17': 134, '15.8': 120, '15.10': 118, '15.9': 115, '15.7': 112, '15.15': 112, '15.16': 105, '15.3': 104, '15.2': 99, '16.3': 67, '15.1': 64, '15.11': 64, '15.14': 64, '16.2': 54, '16.7': 54, '16.9': 50, '16.10': 49, '16.8': 48, '16.17': 45, '15.6': 41, '15.18': 33, '16.4': 21, '16.6': 19, '16.11': 19, '16.1': 18, '16.15': 6, '': 2, '16.14': 2, '16.16': 2})
Invalid game rows: 44
Unfinished game rows: 2
Series with session > 1: 1
Tournament series counts: Counter({'LCK - Split 2 2025': 97, 'LEC - LEC Versus 2026': 79, 'LCK - Split 3 2025': 75, 'LEC - Winter 2025': 59, 'LEC - Spring 2025': 54, 'LEC - Spring 2026': 53, 'LTA South - Split 2 2025': 52, 'LTA North - Split 2 2025': 52, 'LCK - LCK Cup 2025': 38, 'LCS - Split 2 2026': 36, 'LEC - Summer 2025': 30, 'LTA South - Split 3 2025': 22, 'LTA North - Split 3 2025': 22, 'LCS - Split 1 2026': 21, 'LTA South - Split 1 2025': 12, 'LTA North - Split 1 2025': 12, 'LCS - Split 3 2026': 11, 'LTA Cross-Conference - Split 1 2025': 7, 'LCS - Promotion 2026': 7, 'LTA Cross-Conference - Regional Championship 2025': 6})

LoL game 1 — 745 series, 20 events, 29 patches.

LoL game 2 — 570 series, 20 events, 28 patches.

LoL game 3 — 316 series, 20 events, 25 patches.

LoL game 4 — 79 series, 17 events, 12 patches.

LoL game 5 — 30 series, 14 events, 8 patches.

Series 2855902 metadata rows: 0

## B. VALORANT and ability supplements
Selected series: ['2748746', '2808410', '2972877']

Event type counts across selected series

```json
{
  "game-ended-round": 121,
  "game-set-gameClock": 335,
  "game-started-gameClock": 6,
  "game-started-round": 121,
  "game-stopped-gameClock": 6,
  "grid-ended-feed": 3,
  "grid-started-feed": 3,
  "player-completed-beginDefuseBomb": 60,
  "player-completed-captureUltimateOrb": 101,
  "player-completed-defuseBomb": 22,
  "player-completed-explodeBomb": 12,
  "player-completed-plantBomb": 87,
  "player-completed-reachDefuseBombCheckpoint": 22,
  "player-completed-stopDefuseBomb": 60,
  "player-damaged-player": 3823,
  "player-dropped-item": 148,
  "player-killed-player": 858,
  "player-pickedUp-item": 263,
  "player-selfdamaged-player": 20,
  "player-selfkilled-player": 11,
  "player-selfrevived-player": 5,
  "player-teamdamaged-player": 22,
  "player-teamkilled-player": 1,
  "player-used-ability": 4057,
  "round-ended-freezetime": 121,
  "round-started-freezetime": 121,
  "series-ended-game": 6,
  "series-started-game": 6,
  "team-completed-explodeBomb": 1,
  "team-completed-plantBomb": 6,
  "team-won-game": 6,
  "team-won-round": 121,
  "team-won-series": 3,
  "tournament-ended-series": 3,
  "tournament-started-series": 3
}
```

Observed event field paths (sampled nested arrays)

```text
action:str
actor.id:str
actor.state.clock.currentSeconds:int
actor.state.clock.id:str
actor.state.clock.ticking:bool
actor.state.clock.ticksBackwards:bool
actor.state.clock.type:str
actor.state.clock:dict
actor.state.draftActions:list
actor.state.duration:str
actor.state.finished:bool
actor.state.forfeited:bool
actor.state.game.abilities:list
actor.state.game.abilities[].charges:int
actor.state.game.abilities[].id:str
actor.state.game.abilities[].name:str
actor.state.game.abilities[].ready:bool
actor.state.game.abilities[].statePath:list
actor.state.game.abilities[].statePath[].id:str
actor.state.game.alive:bool
actor.state.game.character.id:str
actor.state.game.character.name:str
actor.state.game.character:dict
actor.state.game.currentArmor:int
actor.state.game.currentHealth:int
actor.state.game.damageDealt:int
actor.state.game.damageDealtSources:list
actor.state.game.damageDealtSources[].damageAmount:int
actor.state.game.damageDealtSources[].damageTypes:list
actor.state.game.damageDealtSources[].damageTypes[].damageAmount:int
actor.state.game.damageDealtSources[].damageTypes[].id:str
actor.state.game.damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.game.damageDealtSources[].damageTypes[].type:str
actor.state.game.damageDealtSources[].id:str
actor.state.game.damageDealtSources[].occurrenceCount:int
actor.state.game.damageDealtSources[].source.name:str
actor.state.game.damageDealtSources[].source:dict
actor.state.game.damageDealtTargets:list
actor.state.game.damageDealtTargets[].damageAmount:int
actor.state.game.damageDealtTargets[].damageTypes:list
actor.state.game.damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.game.damageDealtTargets[].damageTypes[].id:str
actor.state.game.damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.game.damageDealtTargets[].damageTypes[].type:str
actor.state.game.damageDealtTargets[].id:str
actor.state.game.damageDealtTargets[].occurrenceCount:int
actor.state.game.damageDealtTargets[].target.name:str
actor.state.game.damageDealtTargets[].target:dict
actor.state.game.damageTaken:int
actor.state.game.deaths:int
actor.state.game.firstKill:bool
actor.state.game.headshots:int
actor.state.game.id:str
actor.state.game.inventory.items:list
actor.state.game.inventory.items[].equipped:int
actor.state.game.inventory.items[].id:str
actor.state.game.inventory.items[].name:str
actor.state.game.inventory.items[].quantity:int
actor.state.game.inventory.items[].stashed:int
actor.state.game.inventory.items[].statePath:list
actor.state.game.inventory.items[].statePath[].id:str
actor.state.game.inventory:dict
actor.state.game.killAssistsGiven:int
actor.state.game.killAssistsReceived:int
actor.state.game.killAssistsReceivedFromPlayer:list
actor.state.game.killAssistsReceivedFromPlayer[].id:str
actor.state.game.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.game.killAssistsReceivedFromPlayer[].playerId:str
actor.state.game.kills:int
actor.state.game.loadoutValue:int
actor.state.game.maxHealth:int
actor.state.game.money:int
actor.state.game.multikills:list
actor.state.game.name:str
actor.state.game.netWorth:int
actor.state.game.objectives:list
actor.state.game.objectives[].completedFirst:bool
actor.state.game.objectives[].completionCount:int
actor.state.game.objectives[].id:str
actor.state.game.objectives[].statePath:list
actor.state.game.objectives[].statePath[].id:str
actor.state.game.objectives[].type:str
actor.state.game.participationStatus:str
actor.state.game.players:list
actor.state.game.players[].id:str
actor.state.game.players[].loadoutValue:int
actor.state.game.players[].money:int
actor.state.game.players[].name:str
actor.state.game.players[].netWorth:int
actor.state.game.players[].position.x:float
actor.state.game.players[].position.y:float
actor.state.game.players[].position:dict
actor.state.game.position.x:float
actor.state.game.position.y:float
actor.state.game.position:dict
actor.state.game.roles:list
actor.state.game.score:int
actor.state.game.selfdamageDealt:int
actor.state.game.selfdamageTaken:int
actor.state.game.selfkills:int
actor.state.game.statePath:list
actor.state.game.statePath[].id:str
actor.state.game.statusEffects:list
actor.state.game.structuresCaptured:int
actor.state.game.structuresDestroyed:int
actor.state.game.teamHeadshots:int
actor.state.game.teamdamageDealt:int
actor.state.game.teamdamageTaken:int
actor.state.game.teamkillAssistsGiven:int
actor.state.game.teamkillAssistsReceived:int
actor.state.game.teamkillAssistsReceivedFromPlayer:list
actor.state.game.teamkills:int
actor.state.game.ultimatePoints:int
actor.state.game.unitKills:list
actor.state.game.weaponKills.bandit:int
actor.state.game.weaponKills.bucky:int
actor.state.game.weaponKills.bulldog:int
actor.state.game.weaponKills.classic:int
actor.state.game.weaponKills.frenzy:int
actor.state.game.weaponKills.ghost:int
actor.state.game.weaponKills.guardian:int
actor.state.game.weaponKills.judge:int
actor.state.game.weaponKills.marshal:int
actor.state.game.weaponKills.melee:int
actor.state.game.weaponKills.odin:int
actor.state.game.weaponKills.operator:int
actor.state.game.weaponKills.outlaw:int
actor.state.game.weaponKills.phantom:int
actor.state.game.weaponKills.sheriff:int
actor.state.game.weaponKills.shorty:int
actor.state.game.weaponKills.spectre:int
actor.state.game.weaponKills.stinger:int
actor.state.game.weaponKills.vandal:int
actor.state.game.weaponKills:dict
actor.state.game.weaponTeamkills:dict
actor.state.game:dict
actor.state.id:str
actor.state.map.bounds.max.x:float
actor.state.map.bounds.max.y:float
actor.state.map.bounds.max:dict
actor.state.map.bounds.min.x:float
actor.state.map.bounds.min.y:float
actor.state.map.bounds.min:dict
actor.state.map.bounds:dict
actor.state.map.id:str
actor.state.map.name:str
actor.state.map:dict
actor.state.name:str
actor.state.nonPlayerCharacters:list
actor.state.paused:bool
actor.state.round.alive:bool
actor.state.round.currentArmor:int
actor.state.round.currentHealth:int
actor.state.round.damageDealt:int
actor.state.round.damageDealtSources:list
actor.state.round.damageDealtSources[].damageAmount:int
actor.state.round.damageDealtSources[].damageTypes:list
actor.state.round.damageDealtSources[].damageTypes[].damageAmount:int
actor.state.round.damageDealtSources[].damageTypes[].id:str
actor.state.round.damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.round.damageDealtSources[].damageTypes[].type:str
actor.state.round.damageDealtSources[].id:str
actor.state.round.damageDealtSources[].occurrenceCount:int
actor.state.round.damageDealtSources[].source.name:str
actor.state.round.damageDealtSources[].source:dict
actor.state.round.damageDealtTargets:list
actor.state.round.damageDealtTargets[].damageAmount:int
actor.state.round.damageDealtTargets[].damageTypes:list
actor.state.round.damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.round.damageDealtTargets[].damageTypes[].id:str
actor.state.round.damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.round.damageDealtTargets[].damageTypes[].type:str
actor.state.round.damageDealtTargets[].id:str
actor.state.round.damageDealtTargets[].occurrenceCount:int
actor.state.round.damageDealtTargets[].target.name:str
actor.state.round.damageDealtTargets[].target:dict
actor.state.round.damageTaken:int
actor.state.round.deaths:int
actor.state.round.firstKill:bool
actor.state.round.headshots:int
actor.state.round.id:str
actor.state.round.killAssistsGiven:int
actor.state.round.killAssistsReceived:int
actor.state.round.killAssistsReceivedFromPlayer:list
actor.state.round.killAssistsReceivedFromPlayer[].id:str
actor.state.round.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.round.killAssistsReceivedFromPlayer[].playerId:str
actor.state.round.kills:int
actor.state.round.maxHealth:int
actor.state.round.name:str
actor.state.round.objectives:list
actor.state.round.objectives[].completedFirst:bool
actor.state.round.objectives[].completionCount:int
actor.state.round.objectives[].id:str
actor.state.round.objectives[].statePath:list
actor.state.round.objectives[].statePath[].id:str
actor.state.round.objectives[].type:str
actor.state.round.participationStatus:str
actor.state.round.segmentType:str
actor.state.round.selfdamageDealt:int
actor.state.round.selfdamageTaken:int
actor.state.round.selfkills:int
actor.state.round.statePath:list
actor.state.round.statePath[].id:str
actor.state.round.teamHeadshots:int
actor.state.round.teamdamageDealt:int
actor.state.round.teamdamageTaken:int
actor.state.round.teamkillAssistsGiven:int
actor.state.round.teamkillAssistsReceived:int
actor.state.round.teamkillAssistsReceivedFromPlayer:list
actor.state.round.teamkills:int
actor.state.round.weaponKills.bandit:int
actor.state.round.weaponKills.bucky:int
actor.state.round.weaponKills.bulldog:int
actor.state.round.weaponKills.classic:int
actor.state.round.weaponKills.frenzy:int
actor.state.round.weaponKills.ghost:int
actor.state.round.weaponKills.guardian:int
actor.state.round.weaponKills.judge:int
actor.state.round.weaponKills.marshal:int
actor.state.round.weaponKills.melee:int
actor.state.round.weaponKills.odin:int
actor.state.round.weaponKills.operator:int
actor.state.round.weaponKills.outlaw:int
actor.state.round.weaponKills.phantom:int
actor.state.round.weaponKills.sheriff:int
actor.state.round.weaponKills.shorty:int
actor.state.round.weaponKills.spectre:int
actor.state.round.weaponKills.stinger:int
actor.state.round.weaponKills.vandal:int
actor.state.round.weaponKills:dict
actor.state.round.weaponTeamkills:dict
actor.state.round.winType:str
actor.state.round.won:bool
actor.state.round:dict
actor.state.segments:list
actor.state.segments[].draftActions:list
actor.state.segments[].duration:str
actor.state.segments[].finished:bool
actor.state.segments[].id:str
actor.state.segments[].segments:list
actor.state.segments[].segments[].draftActions:list
actor.state.segments[].segments[].duration:str
actor.state.segments[].segments[].finished:bool
actor.state.segments[].segments[].id:str
actor.state.segments[].segments[].segments:list
actor.state.segments[].segments[].sequenceNumber:int
actor.state.segments[].segments[].started:bool
actor.state.segments[].segments[].startedAt:str
actor.state.segments[].segments[].statePath:list
actor.state.segments[].segments[].statePath[].id:str
actor.state.segments[].segments[].teams:list
actor.state.segments[].segments[].type:str
actor.state.segments[].sequenceNumber:int
actor.state.segments[].started:bool
actor.state.segments[].startedAt:str
actor.state.segments[].statePath:list
actor.state.segments[].statePath[].id:str
actor.state.segments[].teams:list
actor.state.segments[].teams[].damageDealt:int
actor.state.segments[].teams[].damageDealtSources:list
actor.state.segments[].teams[].damageDealtSources[].damageAmount:int
actor.state.segments[].teams[].damageDealtSources[].damageTypes:list
actor.state.segments[].teams[].damageDealtSources[].damageTypes[].damageAmount:int
actor.state.segments[].teams[].damageDealtSources[].damageTypes[].id:str
actor.state.segments[].teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.segments[].teams[].damageDealtSources[].damageTypes[].type:str
actor.state.segments[].teams[].damageDealtSources[].id:str
actor.state.segments[].teams[].damageDealtSources[].occurrenceCount:int
actor.state.segments[].teams[].damageDealtSources[].source.name:str
actor.state.segments[].teams[].damageDealtSources[].source:dict
actor.state.segments[].teams[].damageDealtTargets:list
actor.state.segments[].teams[].damageDealtTargets[].damageAmount:int
actor.state.segments[].teams[].damageDealtTargets[].damageTypes:list
actor.state.segments[].teams[].damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.segments[].teams[].damageDealtTargets[].damageTypes[].id:str
actor.state.segments[].teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.segments[].teams[].damageDealtTargets[].damageTypes[].type:str
actor.state.segments[].teams[].damageDealtTargets[].id:str
actor.state.segments[].teams[].damageDealtTargets[].occurrenceCount:int
actor.state.segments[].teams[].damageDealtTargets[].target.name:str
actor.state.segments[].teams[].damageDealtTargets[].target:dict
actor.state.segments[].teams[].damageTaken:int
actor.state.segments[].teams[].deaths:int
actor.state.segments[].teams[].firstKill:bool
actor.state.segments[].teams[].headshots:int
actor.state.segments[].teams[].id:str
actor.state.segments[].teams[].killAssistsGiven:int
actor.state.segments[].teams[].killAssistsReceived:int
actor.state.segments[].teams[].killAssistsReceivedFromPlayer:list
actor.state.segments[].teams[].killAssistsReceivedFromPlayer[].id:str
actor.state.segments[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.segments[].teams[].killAssistsReceivedFromPlayer[].playerId:str
actor.state.segments[].teams[].kills:int
actor.state.segments[].teams[].name:str
actor.state.segments[].teams[].objectives:list
actor.state.segments[].teams[].objectives[].completedFirst:bool
actor.state.segments[].teams[].objectives[].completionCount:int
actor.state.segments[].teams[].objectives[].id:str
actor.state.segments[].teams[].objectives[].statePath:list
actor.state.segments[].teams[].objectives[].statePath[].id:str
actor.state.segments[].teams[].objectives[].type:str
actor.state.segments[].teams[].players:list
actor.state.segments[].teams[].players[].alive:bool
actor.state.segments[].teams[].players[].currentArmor:int
actor.state.segments[].teams[].players[].currentHealth:int
actor.state.segments[].teams[].players[].damageDealt:int
actor.state.segments[].teams[].players[].damageDealtSources:list
actor.state.segments[].teams[].players[].damageDealtSources[].damageAmount:int
actor.state.segments[].teams[].players[].damageDealtSources[].damageTypes:list
actor.state.segments[].teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
actor.state.segments[].teams[].players[].damageDealtSources[].damageTypes[].id:str
actor.state.segments[].teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.segments[].teams[].players[].damageDealtSources[].damageTypes[].type:str
actor.state.segments[].teams[].players[].damageDealtSources[].id:str
actor.state.segments[].teams[].players[].damageDealtSources[].occurrenceCount:int
actor.state.segments[].teams[].players[].damageDealtSources[].source.name:str
actor.state.segments[].teams[].players[].damageDealtSources[].source:dict
actor.state.segments[].teams[].players[].damageDealtTargets:list
actor.state.segments[].teams[].players[].damageDealtTargets[].damageAmount:int
actor.state.segments[].teams[].players[].damageDealtTargets[].damageTypes:list
actor.state.segments[].teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.segments[].teams[].players[].damageDealtTargets[].damageTypes[].id:str
actor.state.segments[].teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.segments[].teams[].players[].damageDealtTargets[].damageTypes[].type:str
actor.state.segments[].teams[].players[].damageDealtTargets[].id:str
actor.state.segments[].teams[].players[].damageDealtTargets[].occurrenceCount:int
actor.state.segments[].teams[].players[].damageDealtTargets[].target.name:str
actor.state.segments[].teams[].players[].damageDealtTargets[].target:dict
actor.state.segments[].teams[].players[].damageTaken:int
actor.state.segments[].teams[].players[].deaths:int
actor.state.segments[].teams[].players[].firstKill:bool
actor.state.segments[].teams[].players[].headshots:int
actor.state.segments[].teams[].players[].id:str
actor.state.segments[].teams[].players[].killAssistsGiven:int
actor.state.segments[].teams[].players[].killAssistsReceived:int
actor.state.segments[].teams[].players[].killAssistsReceivedFromPlayer:list
actor.state.segments[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
actor.state.segments[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.segments[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
actor.state.segments[].teams[].players[].kills:int
actor.state.segments[].teams[].players[].maxHealth:int
actor.state.segments[].teams[].players[].name:str
actor.state.segments[].teams[].players[].objectives:list
actor.state.segments[].teams[].players[].objectives[].completedFirst:bool
actor.state.segments[].teams[].players[].objectives[].completionCount:int
actor.state.segments[].teams[].players[].objectives[].id:str
actor.state.segments[].teams[].players[].objectives[].statePath:list
actor.state.segments[].teams[].players[].objectives[].statePath[].id:str
actor.state.segments[].teams[].players[].objectives[].type:str
actor.state.segments[].teams[].players[].participationStatus:str
actor.state.segments[].teams[].players[].segmentType:str
actor.state.segments[].teams[].players[].selfdamageDealt:int
actor.state.segments[].teams[].players[].selfdamageTaken:int
actor.state.segments[].teams[].players[].selfkills:int
actor.state.segments[].teams[].players[].statePath:list
actor.state.segments[].teams[].players[].statePath[].id:str
actor.state.segments[].teams[].players[].teamHeadshots:int
actor.state.segments[].teams[].players[].teamdamageDealt:int
actor.state.segments[].teams[].players[].teamdamageTaken:int
actor.state.segments[].teams[].players[].teamkillAssistsGiven:int
actor.state.segments[].teams[].players[].teamkillAssistsReceived:int
actor.state.segments[].teams[].players[].teamkillAssistsReceivedFromPlayer:list
actor.state.segments[].teams[].players[].teamkills:int
actor.state.segments[].teams[].players[].weaponKills.bandit:int
actor.state.segments[].teams[].players[].weaponKills.classic:int
actor.state.segments[].teams[].players[].weaponKills.ghost:int
actor.state.segments[].teams[].players[].weaponKills.sheriff:int
actor.state.segments[].teams[].players[].weaponKills.vandal:int
actor.state.segments[].teams[].players[].weaponKills:dict
actor.state.segments[].teams[].players[].weaponTeamkills:dict
actor.state.segments[].teams[].selfdamageDealt:int
actor.state.segments[].teams[].selfdamageTaken:int
actor.state.segments[].teams[].selfkills:int
actor.state.segments[].teams[].side:str
actor.state.segments[].teams[].statePath:list
actor.state.segments[].teams[].statePath[].id:str
actor.state.segments[].teams[].teamHeadshots:int
actor.state.segments[].teams[].teamdamageDealt:int
actor.state.segments[].teams[].teamdamageTaken:int
actor.state.segments[].teams[].teamkillAssistsGiven:int
actor.state.segments[].teams[].teamkillAssistsReceived:int
actor.state.segments[].teams[].teamkillAssistsReceivedFromPlayer:list
actor.state.segments[].teams[].teamkills:int
actor.state.segments[].teams[].weaponKills.bandit:int
actor.state.segments[].teams[].weaponKills.bulldog:int
actor.state.segments[].teams[].weaponKills.classic:int
actor.state.segments[].teams[].weaponKills.frenzy:int
actor.state.segments[].teams[].weaponKills.ghost:int
actor.state.segments[].teams[].weaponKills.guardian:int
actor.state.segments[].teams[].weaponKills.judge:int
actor.state.segments[].teams[].weaponKills.marshal:int
actor.state.segments[].teams[].weaponKills.phantom:int
actor.state.segments[].teams[].weaponKills.sheriff:int
actor.state.segments[].teams[].weaponKills.stinger:int
actor.state.segments[].teams[].weaponKills.vandal:int
actor.state.segments[].teams[].weaponKills:dict
actor.state.segments[].teams[].weaponTeamkills:dict
actor.state.segments[].teams[].winType:str
actor.state.segments[].teams[].won:bool
actor.state.segments[].type:str
actor.state.sequenceNumber:int
actor.state.series.deaths:int
actor.state.series.firstKill:bool
actor.state.series.headshots:int
actor.state.series.id:str
actor.state.series.killAssistsGiven:int
actor.state.series.killAssistsReceived:int
actor.state.series.killAssistsReceivedFromPlayer:list
actor.state.series.killAssistsReceivedFromPlayer[].id:str
actor.state.series.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.series.killAssistsReceivedFromPlayer[].playerId:str
actor.state.series.kills:int
actor.state.series.multikills:list
actor.state.series.name:str
actor.state.series.objectives:list
actor.state.series.objectives[].completedFirst:bool
actor.state.series.objectives[].completionCount:int
actor.state.series.objectives[].id:str
actor.state.series.objectives[].statePath:list
actor.state.series.objectives[].statePath[].id:str
actor.state.series.objectives[].type:str
actor.state.series.participationStatus:str
actor.state.series.selfkills:int
actor.state.series.statePath:list
actor.state.series.statePath[].id:str
actor.state.series.structuresCaptured:int
actor.state.series.structuresDestroyed:int
actor.state.series.teamHeadshots:int
actor.state.series.teamkillAssistsGiven:int
actor.state.series.teamkillAssistsReceived:int
actor.state.series.teamkillAssistsReceivedFromPlayer:list
actor.state.series.teamkills:int
actor.state.series.weaponKills.bandit:int
actor.state.series.weaponKills.bucky:int
actor.state.series.weaponKills.bulldog:int
actor.state.series.weaponKills.classic:int
actor.state.series.weaponKills.frenzy:int
actor.state.series.weaponKills.ghost:int
actor.state.series.weaponKills.guardian:int
actor.state.series.weaponKills.judge:int
actor.state.series.weaponKills.marshal:int
actor.state.series.weaponKills.melee:int
actor.state.series.weaponKills.odin:int
actor.state.series.weaponKills.operator:int
actor.state.series.weaponKills.outlaw:int
actor.state.series.weaponKills.phantom:int
actor.state.series.weaponKills.sheriff:int
actor.state.series.weaponKills.shorty:int
actor.state.series.weaponKills.spectre:int
actor.state.series.weaponKills.stinger:int
actor.state.series.weaponKills.vandal:int
actor.state.series.weaponKills:dict
actor.state.series.weaponTeamkills:dict
actor.state.series:dict
actor.state.side:str
actor.state.started:bool
actor.state.startedAt:str
actor.state.statePath:list
actor.state.statePath[].id:str
actor.state.structures:list
actor.state.teamId:str
actor.state.teams:list
actor.state.teams[].damageDealt:int
actor.state.teams[].damageDealtSources:list
actor.state.teams[].damageDealtSources[].damageAmount:int
actor.state.teams[].damageDealtSources[].damageTypes:list
actor.state.teams[].damageDealtSources[].damageTypes[].damageAmount:int
actor.state.teams[].damageDealtSources[].damageTypes[].id:str
actor.state.teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.teams[].damageDealtSources[].damageTypes[].type:str
actor.state.teams[].damageDealtSources[].id:str
actor.state.teams[].damageDealtSources[].occurrenceCount:int
actor.state.teams[].damageDealtSources[].source.name:str
actor.state.teams[].damageDealtSources[].source:dict
actor.state.teams[].damageDealtTargets:list
actor.state.teams[].damageDealtTargets[].damageAmount:int
actor.state.teams[].damageDealtTargets[].damageTypes:list
actor.state.teams[].damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.teams[].damageDealtTargets[].damageTypes[].id:str
actor.state.teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.teams[].damageDealtTargets[].damageTypes[].type:str
actor.state.teams[].damageDealtTargets[].id:str
actor.state.teams[].damageDealtTargets[].occurrenceCount:int
actor.state.teams[].damageDealtTargets[].target.name:str
actor.state.teams[].damageDealtTargets[].target:dict
actor.state.teams[].damageTaken:int
actor.state.teams[].deaths:int
actor.state.teams[].firstKill:bool
actor.state.teams[].headshots:int
actor.state.teams[].id:str
actor.state.teams[].killAssistsGiven:int
actor.state.teams[].killAssistsReceived:int
actor.state.teams[].killAssistsReceivedFromPlayer:list
actor.state.teams[].killAssistsReceivedFromPlayer[].id:str
actor.state.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.teams[].killAssistsReceivedFromPlayer[].playerId:str
actor.state.teams[].kills:int
actor.state.teams[].loadoutValue:int
actor.state.teams[].money:int
actor.state.teams[].multikills:list
actor.state.teams[].name:str
actor.state.teams[].netWorth:int
actor.state.teams[].objectives:list
actor.state.teams[].objectives[].completedFirst:bool
actor.state.teams[].objectives[].completionCount:int
actor.state.teams[].objectives[].id:str
actor.state.teams[].objectives[].statePath:list
actor.state.teams[].objectives[].statePath[].id:str
actor.state.teams[].objectives[].type:str
actor.state.teams[].players:list
actor.state.teams[].players[].abilities:list
actor.state.teams[].players[].abilities[].charges:int
actor.state.teams[].players[].abilities[].id:str
actor.state.teams[].players[].abilities[].name:str
actor.state.teams[].players[].abilities[].ready:bool
actor.state.teams[].players[].abilities[].statePath:list
actor.state.teams[].players[].abilities[].statePath[].id:str
actor.state.teams[].players[].alive:bool
actor.state.teams[].players[].character.id:str
actor.state.teams[].players[].character.name:str
actor.state.teams[].players[].character:dict
actor.state.teams[].players[].currentArmor:int
actor.state.teams[].players[].currentHealth:int
actor.state.teams[].players[].damageDealt:int
actor.state.teams[].players[].damageDealtSources:list
actor.state.teams[].players[].damageDealtSources[].damageAmount:int
actor.state.teams[].players[].damageDealtSources[].damageTypes:list
actor.state.teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
actor.state.teams[].players[].damageDealtSources[].damageTypes[].id:str
actor.state.teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
actor.state.teams[].players[].damageDealtSources[].damageTypes[].type:str
actor.state.teams[].players[].damageDealtSources[].id:str
actor.state.teams[].players[].damageDealtSources[].occurrenceCount:int
actor.state.teams[].players[].damageDealtSources[].source.name:str
actor.state.teams[].players[].damageDealtSources[].source:dict
actor.state.teams[].players[].damageDealtTargets:list
actor.state.teams[].players[].damageDealtTargets[].damageAmount:int
actor.state.teams[].players[].damageDealtTargets[].damageTypes:list
actor.state.teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
actor.state.teams[].players[].damageDealtTargets[].damageTypes[].id:str
actor.state.teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.state.teams[].players[].damageDealtTargets[].damageTypes[].type:str
actor.state.teams[].players[].damageDealtTargets[].id:str
actor.state.teams[].players[].damageDealtTargets[].occurrenceCount:int
actor.state.teams[].players[].damageDealtTargets[].target.name:str
actor.state.teams[].players[].damageDealtTargets[].target:dict
actor.state.teams[].players[].damageTaken:int
actor.state.teams[].players[].deaths:int
actor.state.teams[].players[].firstKill:bool
actor.state.teams[].players[].headshots:int
actor.state.teams[].players[].id:str
actor.state.teams[].players[].inventory.items:list
actor.state.teams[].players[].inventory.items[].equipped:int
actor.state.teams[].players[].inventory.items[].id:str
actor.state.teams[].players[].inventory.items[].name:str
actor.state.teams[].players[].inventory.items[].quantity:int
actor.state.teams[].players[].inventory.items[].stashed:int
actor.state.teams[].players[].inventory.items[].statePath:list
actor.state.teams[].players[].inventory.items[].statePath[].id:str
actor.state.teams[].players[].inventory:dict
actor.state.teams[].players[].killAssistsGiven:int
actor.state.teams[].players[].killAssistsReceived:int
actor.state.teams[].players[].killAssistsReceivedFromPlayer:list
actor.state.teams[].players[].killAssistsReceivedFromPlayer[].id:str
actor.state.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
actor.state.teams[].players[].kills:int
actor.state.teams[].players[].loadoutValue:int
actor.state.teams[].players[].maxHealth:int
actor.state.teams[].players[].money:int
actor.state.teams[].players[].multikills:list
actor.state.teams[].players[].name:str
actor.state.teams[].players[].netWorth:int
actor.state.teams[].players[].objectives:list
actor.state.teams[].players[].objectives[].completedFirst:bool
actor.state.teams[].players[].objectives[].completionCount:int
actor.state.teams[].players[].objectives[].id:str
actor.state.teams[].players[].objectives[].statePath:list
actor.state.teams[].players[].objectives[].statePath[].id:str
actor.state.teams[].players[].objectives[].type:str
actor.state.teams[].players[].participationStatus:str
actor.state.teams[].players[].position.x:float
actor.state.teams[].players[].position.y:float
actor.state.teams[].players[].position:dict
actor.state.teams[].players[].roles:list
actor.state.teams[].players[].segmentType:str
actor.state.teams[].players[].selfdamageDealt:int
actor.state.teams[].players[].selfdamageTaken:int
actor.state.teams[].players[].selfkills:int
actor.state.teams[].players[].statePath:list
actor.state.teams[].players[].statePath[].id:str
actor.state.teams[].players[].statusEffects:list
actor.state.teams[].players[].structuresCaptured:int
actor.state.teams[].players[].structuresDestroyed:int
actor.state.teams[].players[].teamHeadshots:int
actor.state.teams[].players[].teamdamageDealt:int
actor.state.teams[].players[].teamdamageTaken:int
actor.state.teams[].players[].teamkillAssistsGiven:int
actor.state.teams[].players[].teamkillAssistsReceived:int
actor.state.teams[].players[].teamkillAssistsReceivedFromPlayer:list
actor.state.teams[].players[].teamkills:int
actor.state.teams[].players[].ultimatePoints:int
actor.state.teams[].players[].unitKills:list
actor.state.teams[].players[].weaponKills.bandit:int
actor.state.teams[].players[].weaponKills.bulldog:int
actor.state.teams[].players[].weaponKills.classic:int
actor.state.teams[].players[].weaponKills.ghost:int
actor.state.teams[].players[].weaponKills.guardian:int
actor.state.teams[].players[].weaponKills.judge:int
actor.state.teams[].players[].weaponKills.melee:int
actor.state.teams[].players[].weaponKills.operator:int
actor.state.teams[].players[].weaponKills.outlaw:int
actor.state.teams[].players[].weaponKills.phantom:int
actor.state.teams[].players[].weaponKills.sheriff:int
actor.state.teams[].players[].weaponKills.shorty:int
actor.state.teams[].players[].weaponKills.stinger:int
actor.state.teams[].players[].weaponKills.vandal:int
actor.state.teams[].players[].weaponKills:dict
actor.state.teams[].players[].weaponTeamkills:dict
actor.state.teams[].score:int
actor.state.teams[].selfdamageDealt:int
actor.state.teams[].selfdamageTaken:int
actor.state.teams[].selfkills:int
actor.state.teams[].side:str
actor.state.teams[].statePath:list
actor.state.teams[].statePath[].id:str
actor.state.teams[].structuresCaptured:int
actor.state.teams[].structuresDestroyed:int
actor.state.teams[].teamHeadshots:int
actor.state.teams[].teamdamageDealt:int
actor.state.teams[].teamdamageTaken:int
actor.state.teams[].teamkillAssistsGiven:int
actor.state.teams[].teamkillAssistsReceived:int
actor.state.teams[].teamkillAssistsReceivedFromPlayer:list
actor.state.teams[].teamkills:int
actor.state.teams[].unitKills:list
actor.state.teams[].weaponKills.bandit:int
actor.state.teams[].weaponKills.bucky:int
actor.state.teams[].weaponKills.bulldog:int
actor.state.teams[].weaponKills.classic:int
actor.state.teams[].weaponKills.frenzy:int
actor.state.teams[].weaponKills.ghost:int
actor.state.teams[].weaponKills.guardian:int
actor.state.teams[].weaponKills.judge:int
actor.state.teams[].weaponKills.marshal:int
actor.state.teams[].weaponKills.melee:int
actor.state.teams[].weaponKills.odin:int
actor.state.teams[].weaponKills.operator:int
actor.state.teams[].weaponKills.outlaw:int
actor.state.teams[].weaponKills.phantom:int
actor.state.teams[].weaponKills.sheriff:int
actor.state.teams[].weaponKills.shorty:int
actor.state.teams[].weaponKills.spectre:int
actor.state.teams[].weaponKills.stinger:int
actor.state.teams[].weaponKills.vandal:int
actor.state.teams[].weaponKills:dict
actor.state.teams[].weaponTeamkills:dict
actor.state.teams[].winType:str
actor.state.teams[].won:bool
actor.state.titleVersion.name:str
actor.state.titleVersion:dict
actor.state.type:str
actor.state:dict
actor.stateDelta.game.abilities:list
actor.stateDelta.game.abilities[].charges:int
actor.stateDelta.game.abilities[].id:str
actor.stateDelta.game.abilities[].name:str
actor.stateDelta.game.abilities[].ready:bool
actor.stateDelta.game.alive:bool
actor.stateDelta.game.currentArmor:int
actor.stateDelta.game.currentHealth:int
actor.stateDelta.game.damageDealt:int
actor.stateDelta.game.damageDealtSources:list
actor.stateDelta.game.damageDealtSources[].damageAmount:int
actor.stateDelta.game.damageDealtSources[].damageTypes:list
actor.stateDelta.game.damageDealtSources[].damageTypes[].damageAmount:int
actor.stateDelta.game.damageDealtSources[].damageTypes[].id:str
actor.stateDelta.game.damageDealtSources[].damageTypes[].occurrenceCount:int
actor.stateDelta.game.damageDealtSources[].damageTypes[].type:str
actor.stateDelta.game.damageDealtSources[].id:str
actor.stateDelta.game.damageDealtSources[].occurrenceCount:int
actor.stateDelta.game.damageDealtSources[].source.name:str
actor.stateDelta.game.damageDealtSources[].source:dict
actor.stateDelta.game.damageDealtTargets:list
actor.stateDelta.game.damageDealtTargets[].damageAmount:int
actor.stateDelta.game.damageDealtTargets[].damageTypes:list
actor.stateDelta.game.damageDealtTargets[].damageTypes[].damageAmount:int
actor.stateDelta.game.damageDealtTargets[].damageTypes[].id:str
actor.stateDelta.game.damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.stateDelta.game.damageDealtTargets[].damageTypes[].type:str
actor.stateDelta.game.damageDealtTargets[].id:str
actor.stateDelta.game.damageDealtTargets[].occurrenceCount:int
actor.stateDelta.game.damageDealtTargets[].target.name:str
actor.stateDelta.game.damageDealtTargets[].target:dict
actor.stateDelta.game.firstKill:bool
actor.stateDelta.game.id:str
actor.stateDelta.game.killAssistsReceived:int
actor.stateDelta.game.killAssistsReceivedFromPlayer:list
actor.stateDelta.game.killAssistsReceivedFromPlayer[].id:str
actor.stateDelta.game.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.stateDelta.game.killAssistsReceivedFromPlayer[].playerId:str
actor.stateDelta.game.kills:int
actor.stateDelta.game.loadoutValue:int
actor.stateDelta.game.netWorth:int
actor.stateDelta.game.objectives:list
actor.stateDelta.game.objectives[].completedFirst:bool
actor.stateDelta.game.objectives[].completionCount:int
actor.stateDelta.game.objectives[].id:str
actor.stateDelta.game.objectives[].type:str
actor.stateDelta.game.score:int
actor.stateDelta.game.selfdamageDealt:int
actor.stateDelta.game.selfdamageTaken:int
actor.stateDelta.game.teamdamageDealt:int
actor.stateDelta.game.teamkills:int
actor.stateDelta.game.weaponKills.bandit:int
actor.stateDelta.game.weaponKills.bucky:int
actor.stateDelta.game.weaponKills.bulldog:int
actor.stateDelta.game.weaponKills.classic:int
actor.stateDelta.game.weaponKills.frenzy:int
actor.stateDelta.game.weaponKills.ghost:int
actor.stateDelta.game.weaponKills.guardian:int
actor.stateDelta.game.weaponKills.judge:int
actor.stateDelta.game.weaponKills.marshal:int
actor.stateDelta.game.weaponKills.melee:int
actor.stateDelta.game.weaponKills.odin:int
actor.stateDelta.game.weaponKills.operator:int
actor.stateDelta.game.weaponKills.outlaw:int
actor.stateDelta.game.weaponKills.phantom:int
actor.stateDelta.game.weaponKills.sheriff:int
actor.stateDelta.game.weaponKills.shorty:int
actor.stateDelta.game.weaponKills.spectre:int
actor.stateDelta.game.weaponKills.stinger:int
actor.stateDelta.game.weaponKills.vandal:int
actor.stateDelta.game.weaponKills:dict
actor.stateDelta.game.weaponTeamkills:dict
actor.stateDelta.game:dict
actor.stateDelta.id:str
actor.stateDelta.round.alive:bool
actor.stateDelta.round.currentArmor:int
actor.stateDelta.round.currentHealth:int
actor.stateDelta.round.damageDealt:int
actor.stateDelta.round.damageDealtSources:list
actor.stateDelta.round.damageDealtSources[].damageAmount:int
actor.stateDelta.round.damageDealtSources[].damageTypes:list
actor.stateDelta.round.damageDealtSources[].damageTypes[].damageAmount:int
actor.stateDelta.round.damageDealtSources[].damageTypes[].id:str
actor.stateDelta.round.damageDealtSources[].damageTypes[].occurrenceCount:int
actor.stateDelta.round.damageDealtSources[].damageTypes[].type:str
actor.stateDelta.round.damageDealtSources[].id:str
actor.stateDelta.round.damageDealtSources[].occurrenceCount:int
actor.stateDelta.round.damageDealtSources[].source.name:str
actor.stateDelta.round.damageDealtSources[].source:dict
actor.stateDelta.round.damageDealtTargets:list
actor.stateDelta.round.damageDealtTargets[].damageAmount:int
actor.stateDelta.round.damageDealtTargets[].damageTypes:list
actor.stateDelta.round.damageDealtTargets[].damageTypes[].damageAmount:int
actor.stateDelta.round.damageDealtTargets[].damageTypes[].id:str
actor.stateDelta.round.damageDealtTargets[].damageTypes[].occurrenceCount:int
actor.stateDelta.round.damageDealtTargets[].damageTypes[].type:str
actor.stateDelta.round.damageDealtTargets[].id:str
actor.stateDelta.round.damageDealtTargets[].occurrenceCount:int
actor.stateDelta.round.damageDealtTargets[].target.name:str
actor.stateDelta.round.damageDealtTargets[].target:dict
actor.stateDelta.round.firstKill:bool
actor.stateDelta.round.id:str
actor.stateDelta.round.killAssistsReceived:int
actor.stateDelta.round.killAssistsReceivedFromPlayer:list
actor.stateDelta.round.killAssistsReceivedFromPlayer[].id:str
actor.stateDelta.round.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.stateDelta.round.killAssistsReceivedFromPlayer[].playerId:str
actor.stateDelta.round.kills:int
actor.stateDelta.round.objectives:list
actor.stateDelta.round.objectives[].completedFirst:bool
actor.stateDelta.round.objectives[].completionCount:int
actor.stateDelta.round.objectives[].id:str
actor.stateDelta.round.objectives[].type:str
actor.stateDelta.round.segmentType:str
actor.stateDelta.round.selfdamageDealt:int
actor.stateDelta.round.selfdamageTaken:int
actor.stateDelta.round.teamdamageDealt:int
actor.stateDelta.round.teamkills:int
actor.stateDelta.round.weaponKills.bandit:int
actor.stateDelta.round.weaponKills.bucky:int
actor.stateDelta.round.weaponKills.bulldog:int
actor.stateDelta.round.weaponKills.classic:int
actor.stateDelta.round.weaponKills.frenzy:int
actor.stateDelta.round.weaponKills.ghost:int
actor.stateDelta.round.weaponKills.guardian:int
actor.stateDelta.round.weaponKills.judge:int
actor.stateDelta.round.weaponKills.marshal:int
actor.stateDelta.round.weaponKills.melee:int
actor.stateDelta.round.weaponKills.odin:int
actor.stateDelta.round.weaponKills.operator:int
actor.stateDelta.round.weaponKills.outlaw:int
actor.stateDelta.round.weaponKills.phantom:int
actor.stateDelta.round.weaponKills.sheriff:int
actor.stateDelta.round.weaponKills.shorty:int
actor.stateDelta.round.weaponKills.spectre:int
actor.stateDelta.round.weaponKills.stinger:int
actor.stateDelta.round.weaponKills.vandal:int
actor.stateDelta.round.weaponKills:dict
actor.stateDelta.round.weaponTeamkills:dict
actor.stateDelta.round.winType:str
actor.stateDelta.round.won:bool
actor.stateDelta.round:dict
actor.stateDelta.segments:list
actor.stateDelta.segments[].finished:bool
actor.stateDelta.segments[].id:str
actor.stateDelta.segments[].sequenceNumber:int
actor.stateDelta.segments[].started:bool
actor.stateDelta.segments[].startedAt:str
actor.stateDelta.segments[].type:str
actor.stateDelta.sequenceNumber:int
actor.stateDelta.series.firstKill:bool
actor.stateDelta.series.id:str
actor.stateDelta.series.killAssistsReceived:int
actor.stateDelta.series.killAssistsReceivedFromPlayer:list
actor.stateDelta.series.killAssistsReceivedFromPlayer[].id:str
actor.stateDelta.series.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.stateDelta.series.killAssistsReceivedFromPlayer[].playerId:str
actor.stateDelta.series.kills:int
actor.stateDelta.series.objectives:list
actor.stateDelta.series.objectives[].completedFirst:bool
actor.stateDelta.series.objectives[].completionCount:int
actor.stateDelta.series.objectives[].id:str
actor.stateDelta.series.objectives[].type:str
actor.stateDelta.series.teamkills:int
actor.stateDelta.series.weaponKills.bandit:int
actor.stateDelta.series.weaponKills.bucky:int
actor.stateDelta.series.weaponKills.bulldog:int
actor.stateDelta.series.weaponKills.classic:int
actor.stateDelta.series.weaponKills.frenzy:int
actor.stateDelta.series.weaponKills.ghost:int
actor.stateDelta.series.weaponKills.guardian:int
actor.stateDelta.series.weaponKills.judge:int
actor.stateDelta.series.weaponKills.marshal:int
actor.stateDelta.series.weaponKills.melee:int
actor.stateDelta.series.weaponKills.odin:int
actor.stateDelta.series.weaponKills.operator:int
actor.stateDelta.series.weaponKills.outlaw:int
actor.stateDelta.series.weaponKills.phantom:int
actor.stateDelta.series.weaponKills.sheriff:int
actor.stateDelta.series.weaponKills.shorty:int
actor.stateDelta.series.weaponKills.spectre:int
actor.stateDelta.series.weaponKills.stinger:int
actor.stateDelta.series.weaponKills.vandal:int
actor.stateDelta.series.weaponKills:dict
actor.stateDelta.series.weaponTeamkills:dict
actor.stateDelta.series:dict
actor.stateDelta.type:str
actor.stateDelta:dict
actor.type:str
actor:dict
id:str
includesFullState:bool
seriesState.draftActions:list
seriesState.duration:str
seriesState.finished:bool
seriesState.forfeited:bool
seriesState.format:str
seriesState.games:list
seriesState.games[].clock.currentSeconds:int
seriesState.games[].clock.id:str
seriesState.games[].clock.ticking:bool
seriesState.games[].clock.ticksBackwards:bool
seriesState.games[].clock.type:str
seriesState.games[].clock:dict
seriesState.games[].draftActions:list
seriesState.games[].duration:str
seriesState.games[].finished:bool
seriesState.games[].forfeited:bool
seriesState.games[].id:str
seriesState.games[].map.bounds.max.x:float
seriesState.games[].map.bounds.max.y:float
seriesState.games[].map.bounds.max:dict
seriesState.games[].map.bounds.min.x:float
seriesState.games[].map.bounds.min.y:float
seriesState.games[].map.bounds.min:dict
seriesState.games[].map.bounds:dict
seriesState.games[].map.id:str
seriesState.games[].map.name:str
seriesState.games[].map:dict
seriesState.games[].nonPlayerCharacters:list
seriesState.games[].paused:bool
seriesState.games[].segments:list
seriesState.games[].segments[].draftActions:list
seriesState.games[].segments[].duration:str
seriesState.games[].segments[].finished:bool
seriesState.games[].segments[].id:str
seriesState.games[].segments[].segments:list
seriesState.games[].segments[].segments[].draftActions:list
seriesState.games[].segments[].segments[].duration:str
seriesState.games[].segments[].segments[].finished:bool
seriesState.games[].segments[].segments[].id:str
seriesState.games[].segments[].segments[].segments:list
seriesState.games[].segments[].segments[].sequenceNumber:int
seriesState.games[].segments[].segments[].started:bool
seriesState.games[].segments[].segments[].startedAt:str
seriesState.games[].segments[].segments[].statePath:list
seriesState.games[].segments[].segments[].statePath[].id:str
seriesState.games[].segments[].segments[].teams:list
seriesState.games[].segments[].segments[].type:str
seriesState.games[].segments[].sequenceNumber:int
seriesState.games[].segments[].started:bool
seriesState.games[].segments[].startedAt:str
seriesState.games[].segments[].statePath:list
seriesState.games[].segments[].statePath[].id:str
seriesState.games[].segments[].teams:list
seriesState.games[].segments[].teams[].damageDealt:int
seriesState.games[].segments[].teams[].damageDealtSources:list
seriesState.games[].segments[].teams[].damageDealtSources[].damageAmount:int
seriesState.games[].segments[].teams[].damageDealtSources[].damageTypes:list
seriesState.games[].segments[].teams[].damageDealtSources[].damageTypes[].damageAmount:int
seriesState.games[].segments[].teams[].damageDealtSources[].damageTypes[].id:str
seriesState.games[].segments[].teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesState.games[].segments[].teams[].damageDealtSources[].damageTypes[].type:str
seriesState.games[].segments[].teams[].damageDealtSources[].id:str
seriesState.games[].segments[].teams[].damageDealtSources[].occurrenceCount:int
seriesState.games[].segments[].teams[].damageDealtSources[].source.name:str
seriesState.games[].segments[].teams[].damageDealtSources[].source:dict
seriesState.games[].segments[].teams[].damageDealtTargets:list
seriesState.games[].segments[].teams[].damageDealtTargets[].damageAmount:int
seriesState.games[].segments[].teams[].damageDealtTargets[].damageTypes:list
seriesState.games[].segments[].teams[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesState.games[].segments[].teams[].damageDealtTargets[].damageTypes[].id:str
seriesState.games[].segments[].teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesState.games[].segments[].teams[].damageDealtTargets[].damageTypes[].type:str
seriesState.games[].segments[].teams[].damageDealtTargets[].id:str
seriesState.games[].segments[].teams[].damageDealtTargets[].occurrenceCount:int
seriesState.games[].segments[].teams[].damageDealtTargets[].target.name:str
seriesState.games[].segments[].teams[].damageDealtTargets[].target:dict
seriesState.games[].segments[].teams[].damageTaken:int
seriesState.games[].segments[].teams[].deaths:int
seriesState.games[].segments[].teams[].firstKill:bool
seriesState.games[].segments[].teams[].headshots:int
seriesState.games[].segments[].teams[].id:str
seriesState.games[].segments[].teams[].killAssistsGiven:int
seriesState.games[].segments[].teams[].killAssistsReceived:int
seriesState.games[].segments[].teams[].killAssistsReceivedFromPlayer:list
seriesState.games[].segments[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].segments[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].segments[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].segments[].teams[].kills:int
seriesState.games[].segments[].teams[].name:str
seriesState.games[].segments[].teams[].objectives:list
seriesState.games[].segments[].teams[].objectives[].completedFirst:bool
seriesState.games[].segments[].teams[].objectives[].completionCount:int
seriesState.games[].segments[].teams[].objectives[].id:str
seriesState.games[].segments[].teams[].objectives[].statePath:list
seriesState.games[].segments[].teams[].objectives[].statePath[].id:str
seriesState.games[].segments[].teams[].objectives[].type:str
seriesState.games[].segments[].teams[].players:list
seriesState.games[].segments[].teams[].players[].alive:bool
seriesState.games[].segments[].teams[].players[].currentArmor:int
seriesState.games[].segments[].teams[].players[].currentHealth:int
seriesState.games[].segments[].teams[].players[].damageDealt:int
seriesState.games[].segments[].teams[].players[].damageDealtSources:list
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageAmount:int
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageTypes:list
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].id:str
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesState.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].type:str
seriesState.games[].segments[].teams[].players[].damageDealtSources[].id:str
seriesState.games[].segments[].teams[].players[].damageDealtSources[].occurrenceCount:int
seriesState.games[].segments[].teams[].players[].damageDealtSources[].source.name:str
seriesState.games[].segments[].teams[].players[].damageDealtSources[].source:dict
seriesState.games[].segments[].teams[].players[].damageDealtTargets:list
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageAmount:int
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes:list
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].id:str
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].type:str
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].id:str
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].occurrenceCount:int
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].target.name:str
seriesState.games[].segments[].teams[].players[].damageDealtTargets[].target:dict
seriesState.games[].segments[].teams[].players[].damageTaken:int
seriesState.games[].segments[].teams[].players[].deaths:int
seriesState.games[].segments[].teams[].players[].firstKill:bool
seriesState.games[].segments[].teams[].players[].headshots:int
seriesState.games[].segments[].teams[].players[].id:str
seriesState.games[].segments[].teams[].players[].killAssistsGiven:int
seriesState.games[].segments[].teams[].players[].killAssistsReceived:int
seriesState.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesState.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].segments[].teams[].players[].kills:int
seriesState.games[].segments[].teams[].players[].maxHealth:int
seriesState.games[].segments[].teams[].players[].name:str
seriesState.games[].segments[].teams[].players[].objectives:list
seriesState.games[].segments[].teams[].players[].objectives[].completedFirst:bool
seriesState.games[].segments[].teams[].players[].objectives[].completionCount:int
seriesState.games[].segments[].teams[].players[].objectives[].id:str
seriesState.games[].segments[].teams[].players[].objectives[].statePath:list
seriesState.games[].segments[].teams[].players[].objectives[].statePath[].id:str
seriesState.games[].segments[].teams[].players[].objectives[].type:str
seriesState.games[].segments[].teams[].players[].participationStatus:str
seriesState.games[].segments[].teams[].players[].segmentType:str
seriesState.games[].segments[].teams[].players[].selfdamageDealt:int
seriesState.games[].segments[].teams[].players[].selfdamageTaken:int
seriesState.games[].segments[].teams[].players[].selfkills:int
seriesState.games[].segments[].teams[].players[].statePath:list
seriesState.games[].segments[].teams[].players[].statePath[].id:str
seriesState.games[].segments[].teams[].players[].teamHeadshots:int
seriesState.games[].segments[].teams[].players[].teamdamageDealt:int
seriesState.games[].segments[].teams[].players[].teamdamageTaken:int
seriesState.games[].segments[].teams[].players[].teamkillAssistsGiven:int
seriesState.games[].segments[].teams[].players[].teamkillAssistsReceived:int
seriesState.games[].segments[].teams[].players[].teamkillAssistsReceivedFromPlayer:list
seriesState.games[].segments[].teams[].players[].teamkills:int
seriesState.games[].segments[].teams[].players[].weaponKills.bandit:int
seriesState.games[].segments[].teams[].players[].weaponKills.bucky:int
seriesState.games[].segments[].teams[].players[].weaponKills.bulldog:int
seriesState.games[].segments[].teams[].players[].weaponKills.classic:int
seriesState.games[].segments[].teams[].players[].weaponKills.frenzy:int
seriesState.games[].segments[].teams[].players[].weaponKills.ghost:int
seriesState.games[].segments[].teams[].players[].weaponKills.guardian:int
seriesState.games[].segments[].teams[].players[].weaponKills.judge:int
seriesState.games[].segments[].teams[].players[].weaponKills.marshal:int
seriesState.games[].segments[].teams[].players[].weaponKills.melee:int
seriesState.games[].segments[].teams[].players[].weaponKills.odin:int
seriesState.games[].segments[].teams[].players[].weaponKills.operator:int
seriesState.games[].segments[].teams[].players[].weaponKills.outlaw:int
seriesState.games[].segments[].teams[].players[].weaponKills.phantom:int
seriesState.games[].segments[].teams[].players[].weaponKills.sheriff:int
seriesState.games[].segments[].teams[].players[].weaponKills.shorty:int
seriesState.games[].segments[].teams[].players[].weaponKills.spectre:int
seriesState.games[].segments[].teams[].players[].weaponKills.stinger:int
seriesState.games[].segments[].teams[].players[].weaponKills.vandal:int
seriesState.games[].segments[].teams[].players[].weaponKills:dict
seriesState.games[].segments[].teams[].players[].weaponTeamkills:dict
seriesState.games[].segments[].teams[].selfdamageDealt:int
seriesState.games[].segments[].teams[].selfdamageTaken:int
seriesState.games[].segments[].teams[].selfkills:int
seriesState.games[].segments[].teams[].side:str
seriesState.games[].segments[].teams[].statePath:list
seriesState.games[].segments[].teams[].statePath[].id:str
seriesState.games[].segments[].teams[].teamHeadshots:int
seriesState.games[].segments[].teams[].teamdamageDealt:int
seriesState.games[].segments[].teams[].teamdamageTaken:int
seriesState.games[].segments[].teams[].teamkillAssistsGiven:int
seriesState.games[].segments[].teams[].teamkillAssistsReceived:int
seriesState.games[].segments[].teams[].teamkillAssistsReceivedFromPlayer:list
seriesState.games[].segments[].teams[].teamkills:int
seriesState.games[].segments[].teams[].weaponKills.bandit:int
seriesState.games[].segments[].teams[].weaponKills.bucky:int
seriesState.games[].segments[].teams[].weaponKills.bulldog:int
seriesState.games[].segments[].teams[].weaponKills.classic:int
seriesState.games[].segments[].teams[].weaponKills.frenzy:int
seriesState.games[].segments[].teams[].weaponKills.ghost:int
seriesState.games[].segments[].teams[].weaponKills.guardian:int
seriesState.games[].segments[].teams[].weaponKills.judge:int
seriesState.games[].segments[].teams[].weaponKills.marshal:int
seriesState.games[].segments[].teams[].weaponKills.melee:int
seriesState.games[].segments[].teams[].weaponKills.odin:int
seriesState.games[].segments[].teams[].weaponKills.operator:int
seriesState.games[].segments[].teams[].weaponKills.outlaw:int
seriesState.games[].segments[].teams[].weaponKills.phantom:int
seriesState.games[].segments[].teams[].weaponKills.sheriff:int
seriesState.games[].segments[].teams[].weaponKills.shorty:int
seriesState.games[].segments[].teams[].weaponKills.spectre:int
seriesState.games[].segments[].teams[].weaponKills.stinger:int
seriesState.games[].segments[].teams[].weaponKills.vandal:int
seriesState.games[].segments[].teams[].weaponKills:dict
seriesState.games[].segments[].teams[].weaponTeamkills:dict
seriesState.games[].segments[].teams[].winType:str
seriesState.games[].segments[].teams[].won:bool
seriesState.games[].segments[].type:str
seriesState.games[].sequenceNumber:int
seriesState.games[].started:bool
seriesState.games[].startedAt:str
seriesState.games[].statePath:list
seriesState.games[].statePath[].id:str
seriesState.games[].structures:list
seriesState.games[].teams:list
seriesState.games[].teams[].damageDealt:int
seriesState.games[].teams[].damageDealtSources:list
seriesState.games[].teams[].damageDealtSources[].damageAmount:int
seriesState.games[].teams[].damageDealtSources[].damageTypes:list
seriesState.games[].teams[].damageDealtSources[].damageTypes[].damageAmount:int
seriesState.games[].teams[].damageDealtSources[].damageTypes[].id:str
seriesState.games[].teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesState.games[].teams[].damageDealtSources[].damageTypes[].type:str
seriesState.games[].teams[].damageDealtSources[].id:str
seriesState.games[].teams[].damageDealtSources[].occurrenceCount:int
seriesState.games[].teams[].damageDealtSources[].source.name:str
seriesState.games[].teams[].damageDealtSources[].source:dict
seriesState.games[].teams[].damageDealtTargets:list
seriesState.games[].teams[].damageDealtTargets[].damageAmount:int
seriesState.games[].teams[].damageDealtTargets[].damageTypes:list
seriesState.games[].teams[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesState.games[].teams[].damageDealtTargets[].damageTypes[].id:str
seriesState.games[].teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesState.games[].teams[].damageDealtTargets[].damageTypes[].type:str
seriesState.games[].teams[].damageDealtTargets[].id:str
seriesState.games[].teams[].damageDealtTargets[].occurrenceCount:int
seriesState.games[].teams[].damageDealtTargets[].target.name:str
seriesState.games[].teams[].damageDealtTargets[].target:dict
seriesState.games[].teams[].damageTaken:int
seriesState.games[].teams[].deaths:int
seriesState.games[].teams[].firstKill:bool
seriesState.games[].teams[].headshots:int
seriesState.games[].teams[].id:str
seriesState.games[].teams[].killAssistsGiven:int
seriesState.games[].teams[].killAssistsReceived:int
seriesState.games[].teams[].killAssistsReceivedFromPlayer:list
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].teams[].kills:int
seriesState.games[].teams[].loadoutValue:int
seriesState.games[].teams[].money:int
seriesState.games[].teams[].multikills:list
seriesState.games[].teams[].name:str
seriesState.games[].teams[].netWorth:int
seriesState.games[].teams[].objectives:list
seriesState.games[].teams[].objectives[].completedFirst:bool
seriesState.games[].teams[].objectives[].completionCount:int
seriesState.games[].teams[].objectives[].id:str
seriesState.games[].teams[].objectives[].statePath:list
seriesState.games[].teams[].objectives[].statePath[].id:str
seriesState.games[].teams[].objectives[].type:str
seriesState.games[].teams[].players:list
seriesState.games[].teams[].players[].abilities:list
seriesState.games[].teams[].players[].abilities[].charges:int
seriesState.games[].teams[].players[].abilities[].id:str
seriesState.games[].teams[].players[].abilities[].name:str
seriesState.games[].teams[].players[].abilities[].ready:bool
seriesState.games[].teams[].players[].abilities[].statePath:list
seriesState.games[].teams[].players[].abilities[].statePath[].id:str
seriesState.games[].teams[].players[].alive:bool
seriesState.games[].teams[].players[].character.id:str
seriesState.games[].teams[].players[].character.name:str
seriesState.games[].teams[].players[].character:dict
seriesState.games[].teams[].players[].currentArmor:int
seriesState.games[].teams[].players[].currentHealth:int
seriesState.games[].teams[].players[].damageDealt:int
seriesState.games[].teams[].players[].damageDealtSources:list
seriesState.games[].teams[].players[].damageDealtSources[].damageAmount:int
seriesState.games[].teams[].players[].damageDealtSources[].damageTypes:list
seriesState.games[].teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
seriesState.games[].teams[].players[].damageDealtSources[].damageTypes[].id:str
seriesState.games[].teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesState.games[].teams[].players[].damageDealtSources[].damageTypes[].type:str
seriesState.games[].teams[].players[].damageDealtSources[].id:str
seriesState.games[].teams[].players[].damageDealtSources[].occurrenceCount:int
seriesState.games[].teams[].players[].damageDealtSources[].source.name:str
seriesState.games[].teams[].players[].damageDealtSources[].source:dict
seriesState.games[].teams[].players[].damageDealtTargets:list
seriesState.games[].teams[].players[].damageDealtTargets[].damageAmount:int
seriesState.games[].teams[].players[].damageDealtTargets[].damageTypes:list
seriesState.games[].teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesState.games[].teams[].players[].damageDealtTargets[].damageTypes[].id:str
seriesState.games[].teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesState.games[].teams[].players[].damageDealtTargets[].damageTypes[].type:str
seriesState.games[].teams[].players[].damageDealtTargets[].id:str
seriesState.games[].teams[].players[].damageDealtTargets[].occurrenceCount:int
seriesState.games[].teams[].players[].damageDealtTargets[].target.name:str
seriesState.games[].teams[].players[].damageDealtTargets[].target:dict
seriesState.games[].teams[].players[].damageTaken:int
seriesState.games[].teams[].players[].deaths:int
seriesState.games[].teams[].players[].firstKill:bool
seriesState.games[].teams[].players[].headshots:int
seriesState.games[].teams[].players[].id:str
seriesState.games[].teams[].players[].inventory.items:list
seriesState.games[].teams[].players[].inventory.items[].equipped:int
seriesState.games[].teams[].players[].inventory.items[].id:str
seriesState.games[].teams[].players[].inventory.items[].name:str
seriesState.games[].teams[].players[].inventory.items[].quantity:int
seriesState.games[].teams[].players[].inventory.items[].stashed:int
seriesState.games[].teams[].players[].inventory.items[].statePath:list
seriesState.games[].teams[].players[].inventory.items[].statePath[].id:str
seriesState.games[].teams[].players[].inventory:dict
seriesState.games[].teams[].players[].killAssistsGiven:int
seriesState.games[].teams[].players[].killAssistsReceived:int
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].teams[].players[].kills:int
seriesState.games[].teams[].players[].loadoutValue:int
seriesState.games[].teams[].players[].maxHealth:int
seriesState.games[].teams[].players[].money:int
seriesState.games[].teams[].players[].multikills:list
seriesState.games[].teams[].players[].name:str
seriesState.games[].teams[].players[].netWorth:int
seriesState.games[].teams[].players[].objectives:list
seriesState.games[].teams[].players[].objectives[].completedFirst:bool
seriesState.games[].teams[].players[].objectives[].completionCount:int
seriesState.games[].teams[].players[].objectives[].id:str
seriesState.games[].teams[].players[].objectives[].statePath:list
seriesState.games[].teams[].players[].objectives[].statePath[].id:str
seriesState.games[].teams[].players[].objectives[].type:str
seriesState.games[].teams[].players[].participationStatus:str
seriesState.games[].teams[].players[].position.x:float
seriesState.games[].teams[].players[].position.y:float
seriesState.games[].teams[].players[].position:dict
seriesState.games[].teams[].players[].roles:list
seriesState.games[].teams[].players[].selfdamageDealt:int
seriesState.games[].teams[].players[].selfdamageTaken:int
seriesState.games[].teams[].players[].selfkills:int
seriesState.games[].teams[].players[].statePath:list
seriesState.games[].teams[].players[].statePath[].id:str
seriesState.games[].teams[].players[].statusEffects:list
seriesState.games[].teams[].players[].structuresCaptured:int
seriesState.games[].teams[].players[].structuresDestroyed:int
seriesState.games[].teams[].players[].teamHeadshots:int
seriesState.games[].teams[].players[].teamdamageDealt:int
seriesState.games[].teams[].players[].teamdamageTaken:int
seriesState.games[].teams[].players[].teamkillAssistsGiven:int
seriesState.games[].teams[].players[].teamkillAssistsReceived:int
seriesState.games[].teams[].players[].teamkillAssistsReceivedFromPlayer:list
seriesState.games[].teams[].players[].teamkills:int
seriesState.games[].teams[].players[].ultimatePoints:int
seriesState.games[].teams[].players[].unitKills:list
seriesState.games[].teams[].players[].weaponKills.bandit:int
seriesState.games[].teams[].players[].weaponKills.bulldog:int
seriesState.games[].teams[].players[].weaponKills.classic:int
seriesState.games[].teams[].players[].weaponKills.ghost:int
seriesState.games[].teams[].players[].weaponKills.guardian:int
seriesState.games[].teams[].players[].weaponKills.judge:int
seriesState.games[].teams[].players[].weaponKills.melee:int
seriesState.games[].teams[].players[].weaponKills.operator:int
seriesState.games[].teams[].players[].weaponKills.outlaw:int
seriesState.games[].teams[].players[].weaponKills.phantom:int
seriesState.games[].teams[].players[].weaponKills.sheriff:int
seriesState.games[].teams[].players[].weaponKills.shorty:int
seriesState.games[].teams[].players[].weaponKills.stinger:int
seriesState.games[].teams[].players[].weaponKills.vandal:int
seriesState.games[].teams[].players[].weaponKills:dict
seriesState.games[].teams[].players[].weaponTeamkills:dict
seriesState.games[].teams[].score:int
seriesState.games[].teams[].selfdamageDealt:int
seriesState.games[].teams[].selfdamageTaken:int
seriesState.games[].teams[].selfkills:int
seriesState.games[].teams[].side:str
seriesState.games[].teams[].statePath:list
seriesState.games[].teams[].statePath[].id:str
seriesState.games[].teams[].structuresCaptured:int
seriesState.games[].teams[].structuresDestroyed:int
seriesState.games[].teams[].teamHeadshots:int
seriesState.games[].teams[].teamdamageDealt:int
seriesState.games[].teams[].teamdamageTaken:int
seriesState.games[].teams[].teamkillAssistsGiven:int
seriesState.games[].teams[].teamkillAssistsReceived:int
seriesState.games[].teams[].teamkillAssistsReceivedFromPlayer:list
seriesState.games[].teams[].teamkills:int
seriesState.games[].teams[].unitKills:list
seriesState.games[].teams[].weaponKills.bandit:int
seriesState.games[].teams[].weaponKills.bucky:int
seriesState.games[].teams[].weaponKills.bulldog:int
seriesState.games[].teams[].weaponKills.classic:int
seriesState.games[].teams[].weaponKills.frenzy:int
seriesState.games[].teams[].weaponKills.ghost:int
seriesState.games[].teams[].weaponKills.guardian:int
seriesState.games[].teams[].weaponKills.judge:int
seriesState.games[].teams[].weaponKills.marshal:int
seriesState.games[].teams[].weaponKills.melee:int
seriesState.games[].teams[].weaponKills.odin:int
seriesState.games[].teams[].weaponKills.operator:int
seriesState.games[].teams[].weaponKills.outlaw:int
seriesState.games[].teams[].weaponKills.phantom:int
seriesState.games[].teams[].weaponKills.sheriff:int
seriesState.games[].teams[].weaponKills.shorty:int
seriesState.games[].teams[].weaponKills.spectre:int
seriesState.games[].teams[].weaponKills.stinger:int
seriesState.games[].teams[].weaponKills.vandal:int
seriesState.games[].teams[].weaponKills:dict
seriesState.games[].teams[].weaponTeamkills:dict
seriesState.games[].teams[].won:bool
seriesState.games[].titleVersion.name:str
seriesState.games[].titleVersion:dict
seriesState.games[].type:str
seriesState.id:str
seriesState.started:bool
seriesState.startedAt:str
seriesState.teams:list
seriesState.teams[].deaths:int
seriesState.teams[].firstKill:bool
seriesState.teams[].headshots:int
seriesState.teams[].id:str
seriesState.teams[].killAssistsGiven:int
seriesState.teams[].killAssistsReceived:int
seriesState.teams[].killAssistsReceivedFromPlayer:list
seriesState.teams[].killAssistsReceivedFromPlayer[].id:str
seriesState.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.teams[].kills:int
seriesState.teams[].multikills:list
seriesState.teams[].name:str
seriesState.teams[].objectives:list
seriesState.teams[].objectives[].completedFirst:bool
seriesState.teams[].objectives[].completionCount:int
seriesState.teams[].objectives[].id:str
seriesState.teams[].objectives[].statePath:list
seriesState.teams[].objectives[].statePath[].id:str
seriesState.teams[].objectives[].type:str
seriesState.teams[].players:list
seriesState.teams[].players[].deaths:int
seriesState.teams[].players[].firstKill:bool
seriesState.teams[].players[].headshots:int
seriesState.teams[].players[].id:str
seriesState.teams[].players[].killAssistsGiven:int
seriesState.teams[].players[].killAssistsReceived:int
seriesState.teams[].players[].killAssistsReceivedFromPlayer:list
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.teams[].players[].kills:int
seriesState.teams[].players[].multikills:list
seriesState.teams[].players[].name:str
seriesState.teams[].players[].objectives:list
seriesState.teams[].players[].objectives[].completedFirst:bool
seriesState.teams[].players[].objectives[].completionCount:int
seriesState.teams[].players[].objectives[].id:str
seriesState.teams[].players[].objectives[].statePath:list
seriesState.teams[].players[].objectives[].statePath[].id:str
seriesState.teams[].players[].objectives[].type:str
seriesState.teams[].players[].participationStatus:str
seriesState.teams[].players[].selfkills:int
seriesState.teams[].players[].statePath:list
seriesState.teams[].players[].statePath[].id:str
seriesState.teams[].players[].structuresCaptured:int
seriesState.teams[].players[].structuresDestroyed:int
seriesState.teams[].players[].teamHeadshots:int
seriesState.teams[].players[].teamkillAssistsGiven:int
seriesState.teams[].players[].teamkillAssistsReceived:int
seriesState.teams[].players[].teamkillAssistsReceivedFromPlayer:list
seriesState.teams[].players[].teamkills:int
seriesState.teams[].players[].weaponKills.bandit:int
seriesState.teams[].players[].weaponKills.bucky:int
seriesState.teams[].players[].weaponKills.bulldog:int
seriesState.teams[].players[].weaponKills.classic:int
seriesState.teams[].players[].weaponKills.frenzy:int
seriesState.teams[].players[].weaponKills.ghost:int
seriesState.teams[].players[].weaponKills.guardian:int
seriesState.teams[].players[].weaponKills.judge:int
seriesState.teams[].players[].weaponKills.marshal:int
seriesState.teams[].players[].weaponKills.melee:int
seriesState.teams[].players[].weaponKills.odin:int
seriesState.teams[].players[].weaponKills.operator:int
seriesState.teams[].players[].weaponKills.outlaw:int
seriesState.teams[].players[].weaponKills.phantom:int
seriesState.teams[].players[].weaponKills.sheriff:int
seriesState.teams[].players[].weaponKills.shorty:int
seriesState.teams[].players[].weaponKills.spectre:int
seriesState.teams[].players[].weaponKills.stinger:int
seriesState.teams[].players[].weaponKills.vandal:int
seriesState.teams[].players[].weaponKills:dict
seriesState.teams[].players[].weaponTeamkills:dict
seriesState.teams[].score:int
seriesState.teams[].selfkills:int
seriesState.teams[].statePath:list
seriesState.teams[].statePath[].id:str
seriesState.teams[].structuresCaptured:int
seriesState.teams[].structuresDestroyed:int
seriesState.teams[].teamHeadshots:int
seriesState.teams[].teamkillAssistsGiven:int
seriesState.teams[].teamkillAssistsReceived:int
seriesState.teams[].teamkillAssistsReceivedFromPlayer:list
seriesState.teams[].teamkills:int
seriesState.teams[].weaponKills.bandit:int
seriesState.teams[].weaponKills.bucky:int
seriesState.teams[].weaponKills.bulldog:int
seriesState.teams[].weaponKills.classic:int
seriesState.teams[].weaponKills.frenzy:int
seriesState.teams[].weaponKills.ghost:int
seriesState.teams[].weaponKills.guardian:int
seriesState.teams[].weaponKills.judge:int
seriesState.teams[].weaponKills.marshal:int
seriesState.teams[].weaponKills.melee:int
seriesState.teams[].weaponKills.odin:int
seriesState.teams[].weaponKills.operator:int
seriesState.teams[].weaponKills.outlaw:int
seriesState.teams[].weaponKills.phantom:int
seriesState.teams[].weaponKills.sheriff:int
seriesState.teams[].weaponKills.shorty:int
seriesState.teams[].weaponKills.spectre:int
seriesState.teams[].weaponKills.stinger:int
seriesState.teams[].weaponKills.vandal:int
seriesState.teams[].weaponKills:dict
seriesState.teams[].weaponTeamkills:dict
seriesState.teams[].won:bool
seriesState.title.nameShortened:str
seriesState.title:dict
seriesState.valid:bool
seriesState:dict
seriesStateDelta.games:list
seriesStateDelta.games[].id:str
seriesStateDelta.games[].segments:list
seriesStateDelta.games[].segments[].finished:bool
seriesStateDelta.games[].segments[].id:str
seriesStateDelta.games[].segments[].segments:list
seriesStateDelta.games[].segments[].segments[].finished:bool
seriesStateDelta.games[].segments[].segments[].id:str
seriesStateDelta.games[].segments[].segments[].sequenceNumber:int
seriesStateDelta.games[].segments[].segments[].started:bool
seriesStateDelta.games[].segments[].segments[].startedAt:str
seriesStateDelta.games[].segments[].segments[].type:str
seriesStateDelta.games[].segments[].sequenceNumber:int
seriesStateDelta.games[].segments[].started:bool
seriesStateDelta.games[].segments[].startedAt:str
seriesStateDelta.games[].segments[].teams:list
seriesStateDelta.games[].segments[].teams[].damageDealt:int
seriesStateDelta.games[].segments[].teams[].damageDealtSources:list
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageTypes:list
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageTypes[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageTypes[].id:str
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].damageTypes[].type:str
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].id:str
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].source.name:str
seriesStateDelta.games[].segments[].teams[].damageDealtSources[].source:dict
seriesStateDelta.games[].segments[].teams[].damageDealtTargets:list
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageTypes:list
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageTypes[].id:str
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].damageTypes[].type:str
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].id:str
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].target.name:str
seriesStateDelta.games[].segments[].teams[].damageDealtTargets[].target:dict
seriesStateDelta.games[].segments[].teams[].damageTaken:int
seriesStateDelta.games[].segments[].teams[].deaths:int
seriesStateDelta.games[].segments[].teams[].firstKill:bool
seriesStateDelta.games[].segments[].teams[].id:str
seriesStateDelta.games[].segments[].teams[].killAssistsGiven:int
seriesStateDelta.games[].segments[].teams[].killAssistsReceived:int
seriesStateDelta.games[].segments[].teams[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].segments[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].segments[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].segments[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].segments[].teams[].kills:int
seriesStateDelta.games[].segments[].teams[].objectives:list
seriesStateDelta.games[].segments[].teams[].objectives[].completedFirst:bool
seriesStateDelta.games[].segments[].teams[].objectives[].completionCount:int
seriesStateDelta.games[].segments[].teams[].objectives[].id:str
seriesStateDelta.games[].segments[].teams[].objectives[].type:str
seriesStateDelta.games[].segments[].teams[].players:list
seriesStateDelta.games[].segments[].teams[].players[].alive:bool
seriesStateDelta.games[].segments[].teams[].players[].currentArmor:int
seriesStateDelta.games[].segments[].teams[].players[].currentHealth:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealt:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources:list
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageTypes:list
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].id:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].damageTypes[].type:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].id:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].source.name:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtSources[].source:dict
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets:list
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes:list
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].id:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].damageTypes[].type:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].id:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].occurrenceCount:int
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].target.name:str
seriesStateDelta.games[].segments[].teams[].players[].damageDealtTargets[].target:dict
seriesStateDelta.games[].segments[].teams[].players[].damageTaken:int
seriesStateDelta.games[].segments[].teams[].players[].deaths:int
seriesStateDelta.games[].segments[].teams[].players[].firstKill:bool
seriesStateDelta.games[].segments[].teams[].players[].id:str
seriesStateDelta.games[].segments[].teams[].players[].killAssistsGiven:int
seriesStateDelta.games[].segments[].teams[].players[].killAssistsReceived:int
seriesStateDelta.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].segments[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].segments[].teams[].players[].kills:int
seriesStateDelta.games[].segments[].teams[].players[].objectives:list
seriesStateDelta.games[].segments[].teams[].players[].objectives[].completedFirst:bool
seriesStateDelta.games[].segments[].teams[].players[].objectives[].completionCount:int
seriesStateDelta.games[].segments[].teams[].players[].objectives[].id:str
seriesStateDelta.games[].segments[].teams[].players[].objectives[].type:str
seriesStateDelta.games[].segments[].teams[].players[].segmentType:str
seriesStateDelta.games[].segments[].teams[].players[].selfdamageDealt:int
seriesStateDelta.games[].segments[].teams[].players[].selfdamageTaken:int
seriesStateDelta.games[].segments[].teams[].players[].teamdamageDealt:int
seriesStateDelta.games[].segments[].teams[].players[].teamdamageTaken:int
seriesStateDelta.games[].segments[].teams[].players[].teamkills:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.bandit:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.bucky:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.bulldog:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.classic:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.frenzy:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.ghost:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.guardian:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.judge:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.marshal:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.melee:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.odin:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.operator:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.outlaw:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.phantom:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.sheriff:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.shorty:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.spectre:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.stinger:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills.vandal:int
seriesStateDelta.games[].segments[].teams[].players[].weaponKills:dict
seriesStateDelta.games[].segments[].teams[].players[].weaponTeamkills:dict
seriesStateDelta.games[].segments[].teams[].selfdamageDealt:int
seriesStateDelta.games[].segments[].teams[].selfdamageTaken:int
seriesStateDelta.games[].segments[].teams[].teamdamageDealt:int
seriesStateDelta.games[].segments[].teams[].teamdamageTaken:int
seriesStateDelta.games[].segments[].teams[].teamkills:int
seriesStateDelta.games[].segments[].teams[].weaponKills.bandit:int
seriesStateDelta.games[].segments[].teams[].weaponKills.bucky:int
seriesStateDelta.games[].segments[].teams[].weaponKills.bulldog:int
seriesStateDelta.games[].segments[].teams[].weaponKills.classic:int
seriesStateDelta.games[].segments[].teams[].weaponKills.frenzy:int
seriesStateDelta.games[].segments[].teams[].weaponKills.ghost:int
seriesStateDelta.games[].segments[].teams[].weaponKills.guardian:int
seriesStateDelta.games[].segments[].teams[].weaponKills.judge:int
seriesStateDelta.games[].segments[].teams[].weaponKills.marshal:int
seriesStateDelta.games[].segments[].teams[].weaponKills.melee:int
seriesStateDelta.games[].segments[].teams[].weaponKills.odin:int
seriesStateDelta.games[].segments[].teams[].weaponKills.operator:int
seriesStateDelta.games[].segments[].teams[].weaponKills.outlaw:int
seriesStateDelta.games[].segments[].teams[].weaponKills.phantom:int
seriesStateDelta.games[].segments[].teams[].weaponKills.sheriff:int
seriesStateDelta.games[].segments[].teams[].weaponKills.shorty:int
seriesStateDelta.games[].segments[].teams[].weaponKills.spectre:int
seriesStateDelta.games[].segments[].teams[].weaponKills.stinger:int
seriesStateDelta.games[].segments[].teams[].weaponKills.vandal:int
seriesStateDelta.games[].segments[].teams[].weaponKills:dict
seriesStateDelta.games[].segments[].teams[].weaponTeamkills:dict
seriesStateDelta.games[].segments[].teams[].winType:str
seriesStateDelta.games[].segments[].teams[].won:bool
seriesStateDelta.games[].segments[].type:str
seriesStateDelta.games[].teams:list
seriesStateDelta.games[].teams[].damageDealt:int
seriesStateDelta.games[].teams[].damageDealtSources:list
seriesStateDelta.games[].teams[].damageDealtSources[].damageAmount:int
seriesStateDelta.games[].teams[].damageDealtSources[].damageTypes:list
seriesStateDelta.games[].teams[].damageDealtSources[].damageTypes[].damageAmount:int
seriesStateDelta.games[].teams[].damageDealtSources[].damageTypes[].id:str
seriesStateDelta.games[].teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].teams[].damageDealtSources[].damageTypes[].type:str
seriesStateDelta.games[].teams[].damageDealtSources[].id:str
seriesStateDelta.games[].teams[].damageDealtSources[].occurrenceCount:int
seriesStateDelta.games[].teams[].damageDealtSources[].source.name:str
seriesStateDelta.games[].teams[].damageDealtSources[].source:dict
seriesStateDelta.games[].teams[].damageDealtTargets:list
seriesStateDelta.games[].teams[].damageDealtTargets[].damageAmount:int
seriesStateDelta.games[].teams[].damageDealtTargets[].damageTypes:list
seriesStateDelta.games[].teams[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesStateDelta.games[].teams[].damageDealtTargets[].damageTypes[].id:str
seriesStateDelta.games[].teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].teams[].damageDealtTargets[].damageTypes[].type:str
seriesStateDelta.games[].teams[].damageDealtTargets[].id:str
seriesStateDelta.games[].teams[].damageDealtTargets[].occurrenceCount:int
seriesStateDelta.games[].teams[].damageDealtTargets[].target.name:str
seriesStateDelta.games[].teams[].damageDealtTargets[].target:dict
seriesStateDelta.games[].teams[].damageTaken:int
seriesStateDelta.games[].teams[].deaths:int
seriesStateDelta.games[].teams[].firstKill:bool
seriesStateDelta.games[].teams[].id:str
seriesStateDelta.games[].teams[].killAssistsGiven:int
seriesStateDelta.games[].teams[].killAssistsReceived:int
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].teams[].kills:int
seriesStateDelta.games[].teams[].loadoutValue:int
seriesStateDelta.games[].teams[].netWorth:int
seriesStateDelta.games[].teams[].objectives:list
seriesStateDelta.games[].teams[].objectives[].completedFirst:bool
seriesStateDelta.games[].teams[].objectives[].completionCount:int
seriesStateDelta.games[].teams[].objectives[].id:str
seriesStateDelta.games[].teams[].objectives[].type:str
seriesStateDelta.games[].teams[].players:list
seriesStateDelta.games[].teams[].players[].abilities:list
seriesStateDelta.games[].teams[].players[].abilities[].charges:int
seriesStateDelta.games[].teams[].players[].abilities[].id:str
seriesStateDelta.games[].teams[].players[].abilities[].name:str
seriesStateDelta.games[].teams[].players[].abilities[].ready:bool
seriesStateDelta.games[].teams[].players[].alive:bool
seriesStateDelta.games[].teams[].players[].currentArmor:int
seriesStateDelta.games[].teams[].players[].currentHealth:int
seriesStateDelta.games[].teams[].players[].damageDealt:int
seriesStateDelta.games[].teams[].players[].damageDealtSources:list
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageAmount:int
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageTypes:list
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageTypes[].id:str
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].teams[].players[].damageDealtSources[].damageTypes[].type:str
seriesStateDelta.games[].teams[].players[].damageDealtSources[].id:str
seriesStateDelta.games[].teams[].players[].damageDealtSources[].occurrenceCount:int
seriesStateDelta.games[].teams[].players[].damageDealtSources[].source.name:str
seriesStateDelta.games[].teams[].players[].damageDealtSources[].source:dict
seriesStateDelta.games[].teams[].players[].damageDealtTargets:list
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageAmount:int
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageTypes:list
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageTypes[].id:str
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].damageTypes[].type:str
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].id:str
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].occurrenceCount:int
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].target.name:str
seriesStateDelta.games[].teams[].players[].damageDealtTargets[].target:dict
seriesStateDelta.games[].teams[].players[].damageTaken:int
seriesStateDelta.games[].teams[].players[].deaths:int
seriesStateDelta.games[].teams[].players[].firstKill:bool
seriesStateDelta.games[].teams[].players[].id:str
seriesStateDelta.games[].teams[].players[].killAssistsGiven:int
seriesStateDelta.games[].teams[].players[].killAssistsReceived:int
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].teams[].players[].kills:int
seriesStateDelta.games[].teams[].players[].loadoutValue:int
seriesStateDelta.games[].teams[].players[].netWorth:int
seriesStateDelta.games[].teams[].players[].objectives:list
seriesStateDelta.games[].teams[].players[].objectives[].completedFirst:bool
seriesStateDelta.games[].teams[].players[].objectives[].completionCount:int
seriesStateDelta.games[].teams[].players[].objectives[].id:str
seriesStateDelta.games[].teams[].players[].objectives[].type:str
seriesStateDelta.games[].teams[].players[].selfdamageDealt:int
seriesStateDelta.games[].teams[].players[].selfdamageTaken:int
seriesStateDelta.games[].teams[].players[].teamdamageDealt:int
seriesStateDelta.games[].teams[].players[].teamdamageTaken:int
seriesStateDelta.games[].teams[].players[].teamkills:int
seriesStateDelta.games[].teams[].players[].weaponKills.bandit:int
seriesStateDelta.games[].teams[].players[].weaponKills.bucky:int
seriesStateDelta.games[].teams[].players[].weaponKills.bulldog:int
seriesStateDelta.games[].teams[].players[].weaponKills.classic:int
seriesStateDelta.games[].teams[].players[].weaponKills.frenzy:int
seriesStateDelta.games[].teams[].players[].weaponKills.ghost:int
seriesStateDelta.games[].teams[].players[].weaponKills.guardian:int
seriesStateDelta.games[].teams[].players[].weaponKills.judge:int
seriesStateDelta.games[].teams[].players[].weaponKills.marshal:int
seriesStateDelta.games[].teams[].players[].weaponKills.melee:int
seriesStateDelta.games[].teams[].players[].weaponKills.odin:int
seriesStateDelta.games[].teams[].players[].weaponKills.operator:int
seriesStateDelta.games[].teams[].players[].weaponKills.outlaw:int
seriesStateDelta.games[].teams[].players[].weaponKills.phantom:int
seriesStateDelta.games[].teams[].players[].weaponKills.sheriff:int
seriesStateDelta.games[].teams[].players[].weaponKills.shorty:int
seriesStateDelta.games[].teams[].players[].weaponKills.spectre:int
seriesStateDelta.games[].teams[].players[].weaponKills.stinger:int
seriesStateDelta.games[].teams[].players[].weaponKills.vandal:int
seriesStateDelta.games[].teams[].players[].weaponKills:dict
seriesStateDelta.games[].teams[].players[].weaponTeamkills:dict
seriesStateDelta.games[].teams[].score:int
seriesStateDelta.games[].teams[].selfdamageDealt:int
seriesStateDelta.games[].teams[].selfdamageTaken:int
seriesStateDelta.games[].teams[].teamdamageDealt:int
seriesStateDelta.games[].teams[].teamdamageTaken:int
seriesStateDelta.games[].teams[].teamkills:int
seriesStateDelta.games[].teams[].weaponKills.bandit:int
seriesStateDelta.games[].teams[].weaponKills.bucky:int
seriesStateDelta.games[].teams[].weaponKills.bulldog:int
seriesStateDelta.games[].teams[].weaponKills.classic:int
seriesStateDelta.games[].teams[].weaponKills.frenzy:int
seriesStateDelta.games[].teams[].weaponKills.ghost:int
seriesStateDelta.games[].teams[].weaponKills.guardian:int
seriesStateDelta.games[].teams[].weaponKills.judge:int
seriesStateDelta.games[].teams[].weaponKills.marshal:int
seriesStateDelta.games[].teams[].weaponKills.melee:int
seriesStateDelta.games[].teams[].weaponKills.odin:int
seriesStateDelta.games[].teams[].weaponKills.operator:int
seriesStateDelta.games[].teams[].weaponKills.outlaw:int
seriesStateDelta.games[].teams[].weaponKills.phantom:int
seriesStateDelta.games[].teams[].weaponKills.sheriff:int
seriesStateDelta.games[].teams[].weaponKills.shorty:int
seriesStateDelta.games[].teams[].weaponKills.spectre:int
seriesStateDelta.games[].teams[].weaponKills.stinger:int
seriesStateDelta.games[].teams[].weaponKills.vandal:int
seriesStateDelta.games[].teams[].weaponKills:dict
seriesStateDelta.games[].teams[].weaponTeamkills:dict
seriesStateDelta.id:str
seriesStateDelta.teams:list
seriesStateDelta.teams[].deaths:int
seriesStateDelta.teams[].firstKill:bool
seriesStateDelta.teams[].id:str
seriesStateDelta.teams[].killAssistsGiven:int
seriesStateDelta.teams[].killAssistsReceived:int
seriesStateDelta.teams[].killAssistsReceivedFromPlayer:list
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.teams[].kills:int
seriesStateDelta.teams[].objectives:list
seriesStateDelta.teams[].objectives[].completedFirst:bool
seriesStateDelta.teams[].objectives[].completionCount:int
seriesStateDelta.teams[].objectives[].id:str
seriesStateDelta.teams[].objectives[].type:str
seriesStateDelta.teams[].players:list
seriesStateDelta.teams[].players[].deaths:int
seriesStateDelta.teams[].players[].firstKill:bool
seriesStateDelta.teams[].players[].id:str
seriesStateDelta.teams[].players[].killAssistsGiven:int
seriesStateDelta.teams[].players[].killAssistsReceived:int
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer:list
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.teams[].players[].kills:int
seriesStateDelta.teams[].players[].objectives:list
seriesStateDelta.teams[].players[].objectives[].completedFirst:bool
seriesStateDelta.teams[].players[].objectives[].completionCount:int
seriesStateDelta.teams[].players[].objectives[].id:str
seriesStateDelta.teams[].players[].objectives[].type:str
seriesStateDelta.teams[].players[].teamkills:int
seriesStateDelta.teams[].players[].weaponKills.bandit:int
seriesStateDelta.teams[].players[].weaponKills.bucky:int
seriesStateDelta.teams[].players[].weaponKills.bulldog:int
seriesStateDelta.teams[].players[].weaponKills.classic:int
seriesStateDelta.teams[].players[].weaponKills.frenzy:int
seriesStateDelta.teams[].players[].weaponKills.ghost:int
seriesStateDelta.teams[].players[].weaponKills.guardian:int
seriesStateDelta.teams[].players[].weaponKills.judge:int
seriesStateDelta.teams[].players[].weaponKills.marshal:int
seriesStateDelta.teams[].players[].weaponKills.melee:int
seriesStateDelta.teams[].players[].weaponKills.odin:int
seriesStateDelta.teams[].players[].weaponKills.operator:int
seriesStateDelta.teams[].players[].weaponKills.outlaw:int
seriesStateDelta.teams[].players[].weaponKills.phantom:int
seriesStateDelta.teams[].players[].weaponKills.sheriff:int
seriesStateDelta.teams[].players[].weaponKills.shorty:int
seriesStateDelta.teams[].players[].weaponKills.spectre:int
seriesStateDelta.teams[].players[].weaponKills.stinger:int
seriesStateDelta.teams[].players[].weaponKills.vandal:int
seriesStateDelta.teams[].players[].weaponKills:dict
seriesStateDelta.teams[].players[].weaponTeamkills:dict
seriesStateDelta.teams[].teamkills:int
seriesStateDelta.teams[].weaponKills.bandit:int
seriesStateDelta.teams[].weaponKills.bucky:int
seriesStateDelta.teams[].weaponKills.bulldog:int
seriesStateDelta.teams[].weaponKills.classic:int
seriesStateDelta.teams[].weaponKills.frenzy:int
seriesStateDelta.teams[].weaponKills.ghost:int
seriesStateDelta.teams[].weaponKills.guardian:int
seriesStateDelta.teams[].weaponKills.judge:int
seriesStateDelta.teams[].weaponKills.marshal:int
seriesStateDelta.teams[].weaponKills.melee:int
seriesStateDelta.teams[].weaponKills.odin:int
seriesStateDelta.teams[].weaponKills.operator:int
seriesStateDelta.teams[].weaponKills.outlaw:int
seriesStateDelta.teams[].weaponKills.phantom:int
seriesStateDelta.teams[].weaponKills.sheriff:int
seriesStateDelta.teams[].weaponKills.shorty:int
seriesStateDelta.teams[].weaponKills.spectre:int
seriesStateDelta.teams[].weaponKills.stinger:int
seriesStateDelta.teams[].weaponKills.vandal:int
seriesStateDelta.teams[].weaponKills:dict
seriesStateDelta.teams[].weaponTeamkills:dict
seriesStateDelta:dict
target.id:str
target.state.charges:int
target.state.completedFirst:bool
target.state.completionCount:int
target.state.draftActions:list
target.state.duration:str
target.state.finished:bool
target.state.game.alive:bool
target.state.game.currentArmor:int
target.state.game.currentHealth:int
target.state.game.damageDealtSources:list
target.state.game.damageDealtSources[].damageAmount:int
target.state.game.damageDealtSources[].damageTypes:list
target.state.game.damageDealtSources[].damageTypes[].damageAmount:int
target.state.game.damageDealtSources[].damageTypes[].id:str
target.state.game.damageDealtSources[].damageTypes[].occurrenceCount:int
target.state.game.damageDealtSources[].damageTypes[].type:str
target.state.game.damageDealtSources[].id:str
target.state.game.damageDealtSources[].occurrenceCount:int
target.state.game.damageDealtSources[].source.name:str
target.state.game.damageDealtSources[].source:dict
target.state.game.damageDealtTargets:list
target.state.game.damageDealtTargets[].damageAmount:int
target.state.game.damageDealtTargets[].damageTypes:list
target.state.game.damageDealtTargets[].damageTypes[].damageAmount:int
target.state.game.damageDealtTargets[].damageTypes[].id:str
target.state.game.damageDealtTargets[].damageTypes[].occurrenceCount:int
target.state.game.damageDealtTargets[].damageTypes[].type:str
target.state.game.damageDealtTargets[].id:str
target.state.game.damageDealtTargets[].occurrenceCount:int
target.state.game.damageDealtTargets[].target.name:str
target.state.game.damageDealtTargets[].target:dict
target.state.game.damageTaken:int
target.state.game.deaths:int
target.state.game.id:str
target.state.game.loadoutValue:int
target.state.game.money:int
target.state.game.name:str
target.state.game.netWorth:int
target.state.game.position.x:float
target.state.game.position.y:float
target.state.game.position:dict
target.state.game.selfdamageDealt:int
target.state.game.selfdamageTaken:int
target.state.game.teamdamageTaken:int
target.state.game:dict
target.state.id:str
target.state.name:str
target.state.ready:bool
target.state.round.alive:bool
target.state.round.currentArmor:int
target.state.round.currentHealth:int
target.state.round.damageDealtSources:list
target.state.round.damageDealtSources[].damageAmount:int
target.state.round.damageDealtSources[].damageTypes:list
target.state.round.damageDealtSources[].damageTypes[].damageAmount:int
target.state.round.damageDealtSources[].damageTypes[].id:str
target.state.round.damageDealtSources[].damageTypes[].occurrenceCount:int
target.state.round.damageDealtSources[].damageTypes[].type:str
target.state.round.damageDealtSources[].id:str
target.state.round.damageDealtSources[].occurrenceCount:int
target.state.round.damageDealtSources[].source.name:str
target.state.round.damageDealtSources[].source:dict
target.state.round.damageDealtTargets:list
target.state.round.damageDealtTargets[].damageAmount:int
target.state.round.damageDealtTargets[].damageTypes:list
target.state.round.damageDealtTargets[].damageTypes[].damageAmount:int
target.state.round.damageDealtTargets[].damageTypes[].id:str
target.state.round.damageDealtTargets[].damageTypes[].occurrenceCount:int
target.state.round.damageDealtTargets[].damageTypes[].type:str
target.state.round.damageDealtTargets[].id:str
target.state.round.damageDealtTargets[].occurrenceCount:int
target.state.round.damageDealtTargets[].target.name:str
target.state.round.damageDealtTargets[].target:dict
target.state.round.damageTaken:int
target.state.round.deaths:int
target.state.round.id:str
target.state.round.name:str
target.state.round.segmentType:str
target.state.round.selfdamageDealt:int
target.state.round.selfdamageTaken:int
target.state.round.teamdamageTaken:int
target.state.round:dict
target.state.segments:list
target.state.segments[].draftActions:list
target.state.segments[].duration:str
target.state.segments[].finished:bool
target.state.segments[].id:str
target.state.segments[].segments:list
target.state.segments[].sequenceNumber:int
target.state.segments[].started:bool
target.state.segments[].startedAt:str
target.state.segments[].statePath:list
target.state.segments[].statePath[].id:str
target.state.segments[].teams:list
target.state.segments[].type:str
target.state.sequenceNumber:int
target.state.series.deaths:int
target.state.series.id:str
target.state.series.name:str
target.state.series:dict
target.state.side:str
target.state.started:bool
target.state.startedAt:str
target.state.statePath:list
target.state.statePath[].id:str
target.state.teamId:str
target.state.teams:list
target.state.teams[].damageDealt:int
target.state.teams[].damageDealtSources:list
target.state.teams[].damageDealtSources[].damageAmount:int
target.state.teams[].damageDealtSources[].damageTypes:list
target.state.teams[].damageDealtSources[].damageTypes[].damageAmount:int
target.state.teams[].damageDealtSources[].damageTypes[].id:str
target.state.teams[].damageDealtSources[].damageTypes[].occurrenceCount:int
target.state.teams[].damageDealtSources[].damageTypes[].type:str
target.state.teams[].damageDealtSources[].id:str
target.state.teams[].damageDealtSources[].occurrenceCount:int
target.state.teams[].damageDealtSources[].source.name:str
target.state.teams[].damageDealtSources[].source:dict
target.state.teams[].damageDealtTargets:list
target.state.teams[].damageDealtTargets[].damageAmount:int
target.state.teams[].damageDealtTargets[].damageTypes:list
target.state.teams[].damageDealtTargets[].damageTypes[].damageAmount:int
target.state.teams[].damageDealtTargets[].damageTypes[].id:str
target.state.teams[].damageDealtTargets[].damageTypes[].occurrenceCount:int
target.state.teams[].damageDealtTargets[].damageTypes[].type:str
target.state.teams[].damageDealtTargets[].id:str
target.state.teams[].damageDealtTargets[].occurrenceCount:int
target.state.teams[].damageDealtTargets[].target.name:str
target.state.teams[].damageDealtTargets[].target:dict
target.state.teams[].damageTaken:int
target.state.teams[].deaths:int
target.state.teams[].firstKill:bool
target.state.teams[].headshots:int
target.state.teams[].id:str
target.state.teams[].killAssistsGiven:int
target.state.teams[].killAssistsReceived:int
target.state.teams[].killAssistsReceivedFromPlayer:list
target.state.teams[].killAssistsReceivedFromPlayer[].id:str
target.state.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
target.state.teams[].killAssistsReceivedFromPlayer[].playerId:str
target.state.teams[].kills:int
target.state.teams[].name:str
target.state.teams[].objectives:list
target.state.teams[].objectives[].completedFirst:bool
target.state.teams[].objectives[].completionCount:int
target.state.teams[].objectives[].id:str
target.state.teams[].objectives[].statePath:list
target.state.teams[].objectives[].statePath[].id:str
target.state.teams[].objectives[].type:str
target.state.teams[].players:list
target.state.teams[].players[].alive:bool
target.state.teams[].players[].currentArmor:int
target.state.teams[].players[].currentHealth:int
target.state.teams[].players[].damageDealt:int
target.state.teams[].players[].damageDealtSources:list
target.state.teams[].players[].damageDealtSources[].damageAmount:int
target.state.teams[].players[].damageDealtSources[].damageTypes:list
target.state.teams[].players[].damageDealtSources[].damageTypes[].damageAmount:int
target.state.teams[].players[].damageDealtSources[].damageTypes[].id:str
target.state.teams[].players[].damageDealtSources[].damageTypes[].occurrenceCount:int
target.state.teams[].players[].damageDealtSources[].damageTypes[].type:str
target.state.teams[].players[].damageDealtSources[].id:str
target.state.teams[].players[].damageDealtSources[].occurrenceCount:int
target.state.teams[].players[].damageDealtSources[].source.name:str
target.state.teams[].players[].damageDealtSources[].source:dict
target.state.teams[].players[].damageDealtTargets:list
target.state.teams[].players[].damageDealtTargets[].damageAmount:int
target.state.teams[].players[].damageDealtTargets[].damageTypes:list
target.state.teams[].players[].damageDealtTargets[].damageTypes[].damageAmount:int
target.state.teams[].players[].damageDealtTargets[].damageTypes[].id:str
target.state.teams[].players[].damageDealtTargets[].damageTypes[].occurrenceCount:int
target.state.teams[].players[].damageDealtTargets[].damageTypes[].type:str
target.state.teams[].players[].damageDealtTargets[].id:str
target.state.teams[].players[].damageDealtTargets[].occurrenceCount:int
target.state.teams[].players[].damageDealtTargets[].target.name:str
target.state.teams[].players[].damageDealtTargets[].target:dict
target.state.teams[].players[].damageTaken:int
target.state.teams[].players[].deaths:int
target.state.teams[].players[].firstKill:bool
target.state.teams[].players[].headshots:int
target.state.teams[].players[].id:str
target.state.teams[].players[].killAssistsGiven:int
target.state.teams[].players[].killAssistsReceived:int
target.state.teams[].players[].killAssistsReceivedFromPlayer:list
target.state.teams[].players[].killAssistsReceivedFromPlayer[].id:str
target.state.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
target.state.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
target.state.teams[].players[].kills:int
target.state.teams[].players[].maxHealth:int
target.state.teams[].players[].name:str
target.state.teams[].players[].objectives:list
target.state.teams[].players[].objectives[].completedFirst:bool
target.state.teams[].players[].objectives[].completionCount:int
target.state.teams[].players[].objectives[].id:str
target.state.teams[].players[].objectives[].statePath:list
target.state.teams[].players[].objectives[].statePath[].id:str
target.state.teams[].players[].objectives[].type:str
target.state.teams[].players[].participationStatus:str
target.state.teams[].players[].segmentType:str
target.state.teams[].players[].selfdamageDealt:int
target.state.teams[].players[].selfdamageTaken:int
target.state.teams[].players[].selfkills:int
target.state.teams[].players[].statePath:list
target.state.teams[].players[].statePath[].id:str
target.state.teams[].players[].teamHeadshots:int
target.state.teams[].players[].teamdamageDealt:int
target.state.teams[].players[].teamdamageTaken:int
target.state.teams[].players[].teamkillAssistsGiven:int
target.state.teams[].players[].teamkillAssistsReceived:int
target.state.teams[].players[].teamkillAssistsReceivedFromPlayer:list
target.state.teams[].players[].teamkills:int
target.state.teams[].players[].weaponKills.bandit:int
target.state.teams[].players[].weaponKills.bulldog:int
target.state.teams[].players[].weaponKills.classic:int
target.state.teams[].players[].weaponKills.ghost:int
target.state.teams[].players[].weaponKills.guardian:int
target.state.teams[].players[].weaponKills.judge:int
target.state.teams[].players[].weaponKills.melee:int
target.state.teams[].players[].weaponKills.operator:int
target.state.teams[].players[].weaponKills.outlaw:int
target.state.teams[].players[].weaponKills.phantom:int
target.state.teams[].players[].weaponKills.sheriff:int
target.state.teams[].players[].weaponKills.shorty:int
target.state.teams[].players[].weaponKills.stinger:int
target.state.teams[].players[].weaponKills.vandal:int
target.state.teams[].players[].weaponKills:dict
target.state.teams[].players[].weaponTeamkills:dict
target.state.teams[].selfdamageDealt:int
target.state.teams[].selfdamageTaken:int
target.state.teams[].selfkills:int
target.state.teams[].side:str
target.state.teams[].statePath:list
target.state.teams[].statePath[].id:str
target.state.teams[].teamHeadshots:int
target.state.teams[].teamdamageDealt:int
target.state.teams[].teamdamageTaken:int
target.state.teams[].teamkillAssistsGiven:int
target.state.teams[].teamkillAssistsReceived:int
target.state.teams[].teamkillAssistsReceivedFromPlayer:list
target.state.teams[].teamkills:int
target.state.teams[].weaponKills.bandit:int
target.state.teams[].weaponKills.bucky:int
target.state.teams[].weaponKills.bulldog:int
target.state.teams[].weaponKills.classic:int
target.state.teams[].weaponKills.frenzy:int
target.state.teams[].weaponKills.ghost:int
target.state.teams[].weaponKills.guardian:int
target.state.teams[].weaponKills.judge:int
target.state.teams[].weaponKills.marshal:int
target.state.teams[].weaponKills.melee:int
target.state.teams[].weaponKills.odin:int
target.state.teams[].weaponKills.operator:int
target.state.teams[].weaponKills.outlaw:int
target.state.teams[].weaponKills.phantom:int
target.state.teams[].weaponKills.sheriff:int
target.state.teams[].weaponKills.shorty:int
target.state.teams[].weaponKills.spectre:int
target.state.teams[].weaponKills.stinger:int
target.state.teams[].weaponKills.vandal:int
target.state.teams[].weaponKills:dict
target.state.teams[].weaponTeamkills:dict
target.state.teams[].winType:str
target.state.teams[].won:bool
target.state.type:str
target.state:dict
target.stateDelta.charges:int
target.stateDelta.completedFirst:bool
target.stateDelta.completionCount:int
target.stateDelta.finished:bool
target.stateDelta.game.alive:bool
target.stateDelta.game.currentArmor:int
target.stateDelta.game.currentHealth:int
target.stateDelta.game.damageDealtSources:list
target.stateDelta.game.damageDealtSources[].damageAmount:int
target.stateDelta.game.damageDealtSources[].damageTypes:list
target.stateDelta.game.damageDealtSources[].damageTypes[].damageAmount:int
target.stateDelta.game.damageDealtSources[].damageTypes[].id:str
target.stateDelta.game.damageDealtSources[].damageTypes[].occurrenceCount:int
target.stateDelta.game.damageDealtSources[].damageTypes[].type:str
target.stateDelta.game.damageDealtSources[].id:str
target.stateDelta.game.damageDealtSources[].occurrenceCount:int
target.stateDelta.game.damageDealtSources[].source.name:str
target.stateDelta.game.damageDealtSources[].source:dict
target.stateDelta.game.damageDealtTargets:list
target.stateDelta.game.damageDealtTargets[].damageAmount:int
target.stateDelta.game.damageDealtTargets[].damageTypes:list
target.stateDelta.game.damageDealtTargets[].damageTypes[].damageAmount:int
target.stateDelta.game.damageDealtTargets[].damageTypes[].id:str
target.stateDelta.game.damageDealtTargets[].damageTypes[].occurrenceCount:int
target.stateDelta.game.damageDealtTargets[].damageTypes[].type:str
target.stateDelta.game.damageDealtTargets[].id:str
target.stateDelta.game.damageDealtTargets[].occurrenceCount:int
target.stateDelta.game.damageDealtTargets[].target.name:str
target.stateDelta.game.damageDealtTargets[].target:dict
target.stateDelta.game.damageTaken:int
target.stateDelta.game.deaths:int
target.stateDelta.game.id:str
target.stateDelta.game.selfdamageDealt:int
target.stateDelta.game.selfdamageTaken:int
target.stateDelta.game.teamdamageTaken:int
target.stateDelta.game:dict
target.stateDelta.id:str
target.stateDelta.name:str
target.stateDelta.ready:bool
target.stateDelta.round.alive:bool
target.stateDelta.round.currentArmor:int
target.stateDelta.round.currentHealth:int
target.stateDelta.round.damageDealtSources:list
target.stateDelta.round.damageDealtSources[].damageAmount:int
target.stateDelta.round.damageDealtSources[].damageTypes:list
target.stateDelta.round.damageDealtSources[].damageTypes[].damageAmount:int
target.stateDelta.round.damageDealtSources[].damageTypes[].id:str
target.stateDelta.round.damageDealtSources[].damageTypes[].occurrenceCount:int
target.stateDelta.round.damageDealtSources[].damageTypes[].type:str
target.stateDelta.round.damageDealtSources[].id:str
target.stateDelta.round.damageDealtSources[].occurrenceCount:int
target.stateDelta.round.damageDealtSources[].source.name:str
target.stateDelta.round.damageDealtSources[].source:dict
target.stateDelta.round.damageDealtTargets:list
target.stateDelta.round.damageDealtTargets[].damageAmount:int
target.stateDelta.round.damageDealtTargets[].damageTypes:list
target.stateDelta.round.damageDealtTargets[].damageTypes[].damageAmount:int
target.stateDelta.round.damageDealtTargets[].damageTypes[].id:str
target.stateDelta.round.damageDealtTargets[].damageTypes[].occurrenceCount:int
target.stateDelta.round.damageDealtTargets[].damageTypes[].type:str
target.stateDelta.round.damageDealtTargets[].id:str
target.stateDelta.round.damageDealtTargets[].occurrenceCount:int
target.stateDelta.round.damageDealtTargets[].target.name:str
target.stateDelta.round.damageDealtTargets[].target:dict
target.stateDelta.round.damageTaken:int
target.stateDelta.round.deaths:int
target.stateDelta.round.id:str
target.stateDelta.round.segmentType:str
target.stateDelta.round.selfdamageDealt:int
target.stateDelta.round.selfdamageTaken:int
target.stateDelta.round.teamdamageTaken:int
target.stateDelta.round:dict
target.stateDelta.sequenceNumber:int
target.stateDelta.series.deaths:int
target.stateDelta.series.id:str
target.stateDelta.series:dict
target.stateDelta.started:bool
target.stateDelta.startedAt:str
target.stateDelta.teams:list
target.stateDelta.teams[].id:str
target.stateDelta.teams[].winType:str
target.stateDelta.teams[].won:bool
target.stateDelta.type:str
target.stateDelta:dict
target.type:str
target:dict
type:str
```

First full state field paths

```text

```

Selected event examples, excluding series state and state deltas
```json
{"game-started-round": {"id": "84f692c9-ae83-4bc6-897c-8e3b1948b9b7", "includesFullState": true, "type": "game-started-round", "actor": {"type": "game", "id": "7c6d677a-1429-4e83-af6c-539ff3ea762b", "stateDelta": {"id": "7c6d677a-1429-4e83-af6c-539ff3ea762b", "segments": [{"id": "round-1", "type": "round", "sequenceNumber": 1, "started": true, "startedAt": "2025-01-18T00:01:25.252Z"}]}, "state": {"id": "7c6d677a-1429-4e83-af6c-539ff3ea762b", "statePath": [{"id": "7c6d677a-1429-4e83-af6c-539ff3ea762b"}], "sequenceNumber": 1, "map": {"id": "6c6da411-5f28-3dea-99ca-47b6ef41f51e", "name": "fracture", "bounds": {"min": {"x": 3000.0, "y": -6850.0}, "max": {"x": 13900.0, "y": 4700.0}}}, "titleVersion": {"name": "10.00"}, "type": "ESPORTS", "started": true, "finished": false, "paused": false, "startedAt": "2025-01-18T00:01:25.095Z", "clock": {"id": "77e7e902-6ce6-37c4-9c46-615bf98217ee", "type": "gameClock", "ticking": true, "ticksBackwards": false, "currentSeconds": 0}, "structures": [], "nonPlayerCharacters": [], "teams": [{"id": "97", "statePath": [{"id": "97"}], "name": "NRG", "side": "defender", "won": false, "score": 0, "money": 4000, "loadoutValue": 100, "netWorth": 4100, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "objectives": [], "multikills": [], "unitKills": [], "players": [{"id": "10630", "statePath": [{"id": "10630"}], "name": "Verno", "participationStatus": "active", "character": {"name": "sova", "id": "sova"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "shock-bolt", "statePath": [{"id": "shock-bolt"}], "name": "shock-bolt", "charges": 0, "ready": false}, {"id": "recon-bolt", "statePath": [{"id": "recon-bolt"}], "name": "recon-bolt", "charges": 1, "ready": true}, {"id": "owl-drone", "statePath": [{"id": "owl-drone"}], "name": "owl-drone", "charges": 0, "ready": false}, {"id": "hunter's-fury", "statePath": [{"id": "hunter's-fury"}], "name": "hunter's-fury", "charges": 0, "ready": false}], "position": {"x": 9375.0, "y": -539.999634}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "297", "statePath": [{"id": "297"}], "name": "Ethan", "participationStatus": "active", "character": {"name": "breach", "id": "breach"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "flashpoint", "statePath": [{"id": "flashpoint"}], "name": "flashpoint", "charges": 0, "ready": false}, {"id": "fault-line", "statePath": [{"id": "fault-line"}], "name": "fault-line", "charges": 1, "ready": true}, {"id": "aftershock", "statePath": [{"id": "aftershock"}], "name": "aftershock", "charges": 0, "ready": false}, {"id": "rolling-thunder", "statePath": [{"id": "rolling-thunder"}], "name": "rolling-thunder", "charges": 0, "ready": false}], "position": {"x": 9375.0, "y": -1264.99963}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "74432", "statePath": [{"id": "74432"}], "name": "FNS", "participationStatus": "active", "character": {"name": "killjoy", "id": "killjoy"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "nanoswarm", "statePath": [{"id": "nanoswarm"}], "name": "nanoswarm", "charges": 0, "ready": false}, {"id": "alarmbot", "statePath": [{"id": "alarmbot"}], "name": "alarmbot", "charges": 0, "ready": false}, {"id": "turret", "statePath": [{"id": "turret"}], "name": "turret", "charges": 1, "ready": true}, {"id": "lockdown", "statePath": [{"id": "lockdown"}], "name": "lockdown", "charges": 0, "ready": false}], "position": {"x": 9375.0, "y": -289.998322}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "2340", "statePath": [{"id": "2340"}], "name": "s0m", "participationStatus": "active", "character": {"name": "brimstone", "id": "brimstone"}, "money": 800, "loadoutValue": 100, "netWorth": 900, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "stim-beacon", "statePath": [{"id": "stim-beacon"}], "name": "stim-beacon", "charges": 0, "ready": false}, {"id": "incendiary", "statePath": [{"id": "incendiary"}], "name": "incendiary", "charges": 0, "ready": false}, {"id": "sky-smoke", "statePath": [{"id": "sky-smoke"}], "name": "sky-smoke", "charges": 1, "ready": true}, {"id": "orbital-strike", "statePath": [{"id": "orbital-strike"}], "name": "orbital-strike", "charges": 0, "ready": false}], "position": {"x": 9375.0, "y": -14.998291}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "2358", "statePath": [{"id": "2358"}], "name": "mada", "participationStatus": "active", "character": {"name": "raze", "id": "raze"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "blast-pack", "statePath": [{"id": "blast-pack"}], "name": "blast-pack", "charges": 0, "ready": false}, {"id": "paint-shells", "statePath": [{"id": "paint-shells"}], "name": "paint-shells", "charges": 1, "ready": true}, {"id": "boom-bot", "statePath": [{"id": "boom-bot"}], "name": "boom-bot", "charges": 0, "ready": false}, {"id": "showstopper", "statePath": [{"id": "showstopper"}], "name": "showstopper", "charges": 0, "ready": false}], "position": {"x": 9375.0, "y": -889.999634}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "79", "statePath": [{"id": "79"}], "name": "Cloud9", "side": "attacker", "won": false, "score": 0, "money": 4000, "loadoutValue": 250, "netWorth": 4250, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "objectives": [], "multikills": [], "unitKills": [], "players": [{"id": "10612", "statePath": [{"id": "10612"}], "name": "v1c", "participationStatus": "active", "character": {"name": "brimstone", "id": "brimstone"}, "money": 800, "loadoutValue": 100, "netWorth": 900, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "stim-beacon", "statePath": [{"id": "stim-beacon"}], "name": "stim-beacon", "charges": 0, "ready": false}, {"id": "incendiary", "statePath": [{"id": "incendiary"}], "name": "incendiary", "charges": 0, "ready": false}, {"id": "sky-smoke", "statePath": [{"id": "sky-smoke"}], "name": "sky-smoke", "charges": 1, "ready": true}, {"id": "orbital-strike", "statePath": [{"id": "orbital-strike"}], "name": "orbital-strike", "charges": 0, "ready": false}], "position": {"x": 3749.9978, "y": -325.0}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "10636", "statePath": [{"id": "10636"}], "name": "OXY", "participationStatus": "active", "character": {"name": "raze", "id": "raze"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "blast-pack", "statePath": [{"id": "blast-pack"}], "name": "blast-pack", "charges": 0, "ready": false}, {"id": "paint-shells", "statePath": [{"id": "paint-shells"}], "name": "paint-shells", "charges": 1, "ready": true}, {"id": "boom-bot", "statePath": [{"id": "boom-bot"}], "name": "boom-bot", "charges": 0, "ready": false}, {"id": "showstopper", "statePath": [{"id": "showstopper"}], "name": "showstopper", "charges": 0, "ready": false}], "position": {"x": 3724.9978, "y": -1050.0}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "1195", "statePath": [{"id": "1195"}], "name": "mitch", "participationStatus": "active", "character": {"name": "tejo", "id": "tejo"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "guided-salvo", "statePath": [{"id": "guided-salvo"}], "name": "guided-salvo", "charges": 1, "ready": true}, {"id": "special-delivery", "statePath": [{"id": "special-delivery"}], "name": "special-delivery", "charges": 0, "ready": false}, {"id": "armageddon", "statePath": [{"id": "armageddon"}], "name": "armageddon", "charges": 0, "ready": false}, {"id": "stealth-drone", "statePath": [{"id": "stealth-drone"}], "name": "stealth-drone", "charges": 0, "ready": false}], "position": {"x": 3809.9978, "y": -1235.0}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "1193", "statePath": [{"id": "1193"}], "name": "Xeppaa", "participationStatus": "active", "character": {"name": "clove", "id": "clove"}, "money": 800, "loadoutValue": 150, "netWorth": 950, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "pick-me-up", "statePath": [{"id": "pick-me-up"}], "name": "pick-me-up", "charges": 0, "ready": false}, {"id": "ruse", "statePath": [{"id": "ruse"}], "name": "ruse", "charges": 1, "ready": true}, {"id": "not-dead-yet", "statePath": [{"id": "not-dead-yet"}], "name": "not-dead-yet", "charges": 0, "ready": false}, {"id": "meddle", "statePath": [{"id": "meddle"}], "name": "meddle", "charges": 0, "ready": false}], "position": {"x": 3654.9978, "y": -560.0}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}, {"id": "2348", "statePath": [{"id": "2348"}], "name": "neT", "participationStatus": "active", "character": {"name": "killjoy", "id": "killjoy"}, "money": 800, "loadoutValue": 0, "netWorth": 800, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "classic", "statePath": [{"id": "classic"}], "name": "Classic", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [], "multikills": [], "unitKills": [], "abilities": [{"id": "nanoswarm", "statePath": [{"id": "nanoswarm"}], "name": "nanoswarm", "charges": 0, "ready": false}, {"id": "alarmbot", "statePath": [{"id": "alarmbot"}], "name": "alarmbot", "charges": 0, "ready": false}, {"id": "turret", "statePath": [{"id": "turret"}], "name": "turret", "charges": 1, "ready": true}, {"id": "lockdown", "statePath": [{"id": "lockdown"}], "name": "lockdown", "charges": 0, "ready": false}], "position": {"x": 3822.9978, "y": -560.0}, "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}], "segments": [{"id": "round-1", "statePath": [{"id": "round-1"}], "type": "round", "sequenceNumber": 1, "started": true, "finished": false, "startedAt": "2025-01-18T00:01:25.252Z", "teams": [{"id": "97", "statePath": [{"id": "97"}], "name": "NRG", "side": "defender", "won": false, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "players": [{"id": "10630", "statePath": [{"id": "10630"}], "segmentType": "round", "name": "Verno", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "297", "statePath": [{"id": "297"}], "segmentType": "round", "name": "Ethan", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "74432", "statePath": [{"id": "74432"}], "segmentType": "round", "name": "FNS", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2340", "statePath": [{"id": "2340"}], "segmentType": "round", "name": "s0m", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2358", "statePath": [{"id": "2358"}], "segmentType": "round", "name": "mada", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "winType": ""}, {"id": "79", "statePath": [{"id": "79"}], "name": "Cloud9", "side": "attacker", "won": false, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "players": [{"id": "10612", "statePath": [{"id": "10612"}], "segmentType": "round", "name": "v1c", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "10636", "statePath": [{"id": "10636"}], "segmentType": "round", "name": "OXY", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "1195", "statePath": [{"id": "1195"}], "segmentType": "round", "name": "mitch", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "1193", "statePath": [{"id": "1193"}], "segmentType": "round", "name": "Xeppaa", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2348", "statePath": [{"id": "2348"}], "segmentType": "round", "name": "neT", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "winType": ""}], "segments": [{"id": "freezetime-1", "statePath": [{"id": "freezetime-1"}], "type": "freezetime", "sequenceNumber": 1, "started": false, "finished": false, "teams": [], "segments": [], "draftActions": [], "duration": "PT0S"}], "draftActions": [], "duration": "PT0S"}], "draftActions": [], "duration": "PT0.157S"}}, "action": "started", "target": {"type": "round", "id": "round-1", "stateDelta": {"id": "round-1", "type": "round", "sequenceNumber": 1, "started": true, "startedAt": "2025-01-18T00:01:25.252Z"}, "state": {"id": "round-1", "statePath": [{"id": "round-1"}], "type": "round", "sequenceNumber": 1, "started": true, "finished": false, "startedAt": "2025-01-18T00:01:25.252Z", "teams": [{"id": "97", "statePath": [{"id": "97"}], "name": "NRG", "side": "defender", "won": false, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "players": [{"id": "10630", "statePath": [{"id": "10630"}], "segmentType": "round", "name": "Verno", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "297", "statePath": [{"id": "297"}], "segmentType": "round", "name": "Ethan", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "74432", "statePath": [{"id": "74432"}], "segmentType": "round", "name": "FNS", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2340", "statePath": [{"id": "2340"}], "segmentType": "round", "name": "s0m", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2358", "statePath": [{"id": "2358"}], "segmentType": "round", "name": "mada", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "winType": ""}, {"id": "79", "statePath": [{"id": "79"}], "name": "Cloud9", "side": "attacker", "won": false, "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "players": [{"id": "10612", "statePath": [{"id": "10612"}], "segmentType": "round", "name": "v1c", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "10636", "statePath": [{"id": "10636"}], "segmentType": "round", "name": "OXY", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "1195", "statePath": [{"id": "1195"}], "segmentType": "round", "name": "mitch", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "1193", "statePath": [{"id": "1193"}], "segmentType": "round", "name": "Xeppaa", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}, {"id": "2348", "statePath": [{"id": "2348"}], "segmentType": "round", "name": "neT", "participationStatus": "active", "kills": 0, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [], "alive": true, "currentArmor": 0, "currentHealth": 100, "damageDealt": 0, "damageTaken": 0, "headshots": 0, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}], "damageDealt": 0, "damageTaken": 0, "headshots": 0, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "winType": ""}], "segments": [{"id": "freezetime-1", "statePath": [{"id": "freezetime-1"}], "type": "freezetime", "sequenceNumber": 1, "started": false, "finished": false, "teams": [], "segments": [], "draftActions": [], "duration": "PT0S"}], "draftActions": [], "duration": "PT0S"}}}, "player-used-ability": {"id": "eeb550ed-5a4e-4f58-8e94-dcb4f340dc43", "includesFullState": false, "type": "player-used-ability", "actor": {"type": "player", "id": "2358", "stateDelta": {"id": "2358", "game": {"id": "2358", "loadoutValue": -200, "netWorth": -200, "abilities": [{"id": "blast-pack", "name": "blast-pack", "ready": false, "charges": -1}]}}, "state": {"id": "2358", "name": "mada", "teamId": "97", "side": "defender", "game": {"id": "2358", "name": "mada", "money": 100, "loadoutValue": 500, "netWorth": 600, "abilities": [{"id": "blast-pack", "name": "blast-pack", "ready": false, "charges": 0}], "position": {"x": 9375.0, "y": -889.999634}}}}, "action": "used", "target": {"type": "ability", "id": "blast-pack", "stateDelta": {"id": "blast-pack", "name": "blast-pack", "ready": false, "charges": -1}, "state": {"id": "blast-pack", "name": "blast-pack", "ready": false, "charges": 0}}}, "player-damaged-player": {"id": "a21449c4-c122-476e-b869-d674ea28f4e8", "includesFullState": false, "type": "player-damaged-player", "actor": {"type": "player", "id": "74432", "stateDelta": {"id": "74432", "game": {"id": "74432", "damageDealtSources": [{"id": "damageDealtSource-knife", "source": {"name": "knife"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealt": 6}, "round": {"id": "74432", "segmentType": "round", "damageDealtSources": [{"id": "damageDealtSource-knife", "source": {"name": "knife"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealt": 6}}, "state": {"id": "74432", "name": "FNS", "teamId": "97", "side": "defender", "game": {"id": "74432", "name": "FNS", "money": 0, "loadoutValue": 400, "netWorth": 400, "position": {"x": 8805.98926, "y": -4993.08545}, "damageDealtSources": [{"id": "damageDealtSource-knife", "source": {"name": "knife"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealt": 6}, "round": {"id": "74432", "segmentType": "round", "name": "FNS", "damageDealtSources": [{"id": "damageDealtSource-knife", "source": {"name": "knife"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 6, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 6, "occurrenceCount": 1}]}], "damageDealt": 6}}}, "action": "damaged", "target": {"type": "player", "id": "10612", "stateDelta": {"id": "10612", "game": {"id": "10612", "currentHealth": -6, "damageTaken": 6}, "round": {"id": "10612", "segmentType": "round", "currentHealth": -6, "damageTaken": 6}}, "state": {"id": "10612", "name": "v1c", "teamId": "79", "side": "attacker", "game": {"id": "10612", "name": "v1c", "money": 100, "loadoutValue": 800, "netWorth": 900, "position": {"x": 10550.0469, "y": -3910.13647}, "currentHealth": 94, "damageTaken": 6}, "round": {"id": "10612", "segmentType": "round", "name": "v1c", "currentHealth": 94, "damageTaken": 6}}}}, "player-killed-player": {"id": "803073e5-0916-49d3-8c40-ce236d9cce2a", "includesFullState": false, "type": "player-killed-player", "actor": {"type": "player", "id": "2340", "stateDelta": {"id": "2340", "series": {"id": "2340", "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true}, "game": {"id": "2340", "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true}, "round": {"id": "2340", "segmentType": "round", "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true}}, "state": {"id": "2340", "name": "s0m", "teamId": "97", "side": "defender", "series": {"id": "2340", "name": "s0m", "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true}, "game": {"id": "2340", "name": "s0m", "money": 0, "loadoutValue": 600, "netWorth": 600, "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true, "position": {"x": 7522.7168, "y": -6404.66943}}, "round": {"id": "2340", "segmentType": "round", "name": "s0m", "kills": 1, "weaponKills": {"classic": 1}, "firstKill": true}}}, "action": "killed", "target": {"type": "player", "id": "1193", "stateDelta": {"id": "1193", "series": {"id": "1193", "deaths": 1}, "game": {"id": "1193", "deaths": 1, "alive": false, "currentHealth": 0}, "round": {"id": "1193", "segmentType": "round", "deaths": 1, "alive": false, "currentHealth": 0}}, "state": {"id": "1193", "name": "Xeppaa", "teamId": "79", "side": "attacker", "series": {"id": "1193", "name": "Xeppaa", "deaths": 1}, "game": {"id": "1193", "name": "Xeppaa", "money": 50, "loadoutValue": 200, "netWorth": 250, "deaths": 1, "position": {"x": 8529.97461, "y": -4971.92871}, "alive": false, "currentHealth": 0}, "round": {"id": "1193", "segmentType": "round", "name": "Xeppaa", "deaths": 1, "alive": false, "currentHealth": 0}}}}, "player-completed-plantBomb": {"id": "ee213500-120b-4845-86a0-cb630d4014c6", "includesFullState": true, "type": "player-completed-plantBomb", "actor": {"type": "player", "id": "10612", "stateDelta": {"id": "10612", "series": {"id": "10612", "objectives": [{"id": "plantBomb", "type": "plantBomb", "completedFirst": true, "completionCount": 1}]}, "game": {"id": "10612", "objectives": [{"id": "plantBomb", "type": "plantBomb", "completedFirst": true, "completionCount": 1}]}, "round": {"id": "10612", "segmentType": "round", "objectives": [{"id": "plantBomb", "type": "plantBomb", "completedFirst": true, "completionCount": 1}]}}, "state": {"id": "10612", "teamId": "79", "side": "attacker", "series": {"id": "10612", "statePath": [{"id": "10612"}], "name": "v1c", "participationStatus": "active", "kills": 1, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {"ghost": 1}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "objectives": [{"id": "plantBomb", "statePath": [{"id": "plantBomb"}], "type": "plantBomb", "completionCount": 1, "completedFirst": true}], "multikills": [], "headshots": 1, "teamHeadshots": 0}, "game": {"id": "10612", "statePath": [{"id": "10612"}], "name": "v1c", "participationStatus": "active", "character": {"name": "brimstone", "id": "brimstone"}, "money": 100, "loadoutValue": 600, "netWorth": 700, "kills": 1, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {"ghost": 1}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "structuresDestroyed": 0, "structuresCaptured": 0, "inventory": {"items": [{"id": "melee", "statePath": [{"id": "melee"}], "name": "Melee", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "spike", "statePath": [{"id": "spike"}], "name": "Spike", "quantity": 1, "equipped": 1, "stashed": 0}, {"id": "ghost", "statePath": [{"id": "ghost"}], "name": "Ghost", "quantity": 1, "equipped": 1, "stashed": 0}]}, "objectives": [{"id": "plantBomb", "statePath": [{"id": "plantBomb"}], "type": "plantBomb", "completionCount": 1, "completedFirst": true}], "multikills": [], "unitKills": [], "abilities": [{"id": "stim-beacon", "statePath": [{"id": "stim-beacon"}], "name": "stim-beacon", "charges": 0, "ready": false}, {"id": "incendiary", "statePath": [{"id": "incendiary"}], "name": "incendiary", "charges": 0, "ready": false}, {"id": "sky-smoke", "statePath": [{"id": "sky-smoke"}], "name": "sky-smoke", "charges": 1, "ready": true}, {"id": "orbital-strike", "statePath": [{"id": "orbital-strike"}], "name": "orbital-strike", "charges": 0, "ready": false}], "position": {"x": 7229.14844, "y": -6097.12451}, "damageDealtSources": [{"id": "damageDealtSource-ghost", "source": {"name": "ghost"}, "damageAmount": 125, "occurrenceCount": 2, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 125, "occurrenceCount": 2}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 30, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 30, "occurrenceCount": 1}]}, {"id": "damageDealtTarget-head", "target": {"name": "head"}, "damageAmount": 95, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 95, "occurrenceCount": 1}]}], "alive": true, "currentArmor": 0, "currentHealth": 82, "damageDealt": 125, "damageTaken": 18, "headshots": 1, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0, "ultimatePoints": 1}, "name": "v1c", "round": {"id": "10612", "statePath": [{"id": "10612"}], "segmentType": "round", "name": "v1c", "participationStatus": "active", "kills": 1, "killAssistsReceived": 0, "killAssistsGiven": 0, "killAssistsReceivedFromPlayer": [], "weaponKills": {"ghost": 1}, "teamkills": 0, "teamkillAssistsReceived": 0, "teamkillAssistsGiven": 0, "teamkillAssistsReceivedFromPlayer": [], "weaponTeamkills": {}, "selfkills": 0, "deaths": 0, "firstKill": false, "objectives": [{"id": "plantBomb", "statePath": [{"id": "plantBomb"}], "type": "plantBomb", "completionCount": 1, "completedFirst": true}], "damageDealtSources": [{"id": "damageDealtSource-ghost", "source": {"name": "ghost"}, "damageAmount": 125, "occurrenceCount": 2, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 125, "occurrenceCount": 2}]}], "damageDealtTargets": [{"id": "damageDealtTarget-body", "target": {"name": "body"}, "damageAmount": 30, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 30, "occurrenceCount": 1}]}, {"id": "damageDealtTarget-head", "target": {"name": "head"}, "damageAmount": 95, "occurrenceCount": 1, "damageTypes": [{"id": "damageDealtType-enemyDamage", "type": "enemyDamage", "damageAmount": 95, "occurrenceCount": 1}]}], "alive": true, "currentArmor": 0, "currentHealth": 82, "damageDealt": 125, "damageTaken": 18, "headshots": 1, "maxHealth": 100, "selfdamageDealt": 0, "selfdamageTaken": 0, "teamHeadshots": 0, "teamdamageDealt": 0, "teamdamageTaken": 0}}}, "action": "completed", "target": {"type": "plantBomb", "id": "plantBomb", "stateDelta": {"id": "plantBomb", "type": "plantBomb", "completedFirst": true, "completionCount": 1}, "state": {"id": "plantBomb", "statePath": [{"id": "plantBomb"}], "type": "plantBomb", "completionCount": 1, "completedFirst": true}}}, "team-won-round": {"id": "919a0e64-f543-450c-b02a-4c51124411a2", "includesFullState": false, "type": "team-won-round", "actor": {"type": "team", "id": "79", "stateDelta": {"id": "79", "game": {"id": "79", "score": 1}, "round": {"id": "79", "won": true, "winType": "opponentEliminated"}}, "state": {"id": "79", "name": "Cloud9", "side": "attacker", "game": {"id": "79", "score": 1, "money": 1650, "loadoutValue": 2650, "netWorth": 4300, "players": [{"id": "10612", "name": "v1c", "money": 400, "loadoutValue": 600, "netWorth": 1000, "position": {"x": 9085.7207, "y": -3983.90845}}, {"id": "10636", "name": "OXY", "money": 300, "loadoutValue": 900, "netWorth": 1200, "position": {"x": 9416.57227, "y": -3917.06445}}, {"id": "1195", "name": "mitch", "money": 300, "loadoutValue": 0, "netWorth": 300, "position": {"x": 10117.0811, "y": -5419.77295}}, {"id": "1193", "name": "Xeppaa", "money": 350, "loadoutValue": 350, "netWorth": 700, "position": {"x": 8529.97461, "y": -4971.92871}}, {"id": "2348", "name": "neT", "money": 300, "loadoutValue": 800, "netWorth": 1100, "position": {"x": 5542.43457, "y": -4515.9248}}]}, "round": {"id": "79", "won": true, "winType": "opponentEliminated"}}}, "action": "won", "target": {"type": "round", "id": "round-1", "stateDelta": {"id": "round-1", "type": "round", "sequenceNumber": 1, "teams": [{"id": "79", "won": true, "winType": "opponentEliminated"}]}, "state": {"id": "round-1", "type": "round", "sequenceNumber": 1, "teams": [{"id": "79", "won": true, "winType": "opponentEliminated"}]}}}, "player-completed-defuseBomb": {"id": "94e1f900-9c14-4805-b41b-0e2a6b7a3a69", "includesFullState": false, "type": "player-completed-defuseBomb", "actor": {"type": "player", "id": "297", "stateDelta": {"id": "297", "series": {"id": "297", "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completedFirst": true, "completionCount": 1}]}, "game": {"id": "297", "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completedFirst": true, "completionCount": 1}]}, "round": {"id": "297", "segmentType": "round", "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completedFirst": true, "completionCount": 1}]}}, "state": {"id": "297", "name": "Ethan", "teamId": "97", "side": "defender", "series": {"id": "297", "name": "Ethan", "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completionCount": 1, "completedFirst": true}]}, "game": {"id": "297", "name": "Ethan", "money": 1450, "loadoutValue": 3300, "netWorth": 4750, "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completionCount": 1, "completedFirst": true}], "position": {"x": 7560.45459, "y": -5934.14258}}, "round": {"id": "297", "segmentType": "round", "name": "Ethan", "objectives": [{"id": "defuseBomb", "type": "defuseBomb", "completionCount": 1, "completedFirst": true}]}}}, "action": "completed", "target": {"type": "defuseBomb", "id": "defuseBomb", "stateDelta": {"id": "defuseBomb", "type": "defuseBomb", "completedFirst": true, "completionCount": 1}, "state": {"id": "defuseBomb", "type": "defuseBomb", "completionCount": 1, "completedFirst": true}}}}
```

Full state snapshots across selected series: 601. These are event driven; they do not establish a fixed tick rate.
Relevant event types absent from this sample: 
Ward-related event types observed: {}
Draft action event types observed: {}

In-grid cast IDs matching sampled ability events: 4027/4027.

```json
{
  "quality": {
    "ok": 4194,
    "gap_exceeded": 168
  },
  "abilities": {
    "blast-pack": 149,
    "boom-bot": 68,
    "turret": 168,
    "alarmbot": 92,
    "nanoswarm": 125,
    "sky-smoke": 97,
    "guided-salvo": 88,
    "ruse": 104,
    "fault-line": 112,
    "stealth-drone": 42,
    "paint-shells": 114,
    "flashpoint": 82,
    "recon-bolt": 120,
    "stim-beacon": 32,
    "special-delivery": 29,
    "incendiary": 16,
    "owl-drone": 47,
    "shock-bolt": 51,
    "meddle": 14,
    "aftershock": 34,
    "showstopper": 20,
    "pick-me-up": 9,
    "orbital-strike": 7,
    "not-dead-yet": 5,
    "armageddon": 7,
    "lockdown": 9,
    "hunter's-fury": 9,
    "rolling-thunder": 7,
    "shrouded-step": 89,
    "toxic-screen": 108,
    "dark-cover": 350,
    "arc-rose": 108,
    "gravnet": 46,
    "paranoia": 86,
    "poison-cloud": 95,
    "razorvine": 112,
    "sonic-sensor": 48,
    "haunt": 188,
    "barrier-mesh": 28,
    "shear": 70,
    "prowler": 175,
    "snake-bite": 55,
    "seize": 77,
    "steel-garden": 8,
    "from-the-shadows": 13,
    "annihilation": 8,
    "nightfall": 15,
    "viper's-pit": 9,
    "stars": 344,
    "nebula-dissipate": 104,
    "gatecrash": 37,
    "nova-pulse": 33,
    "blindside": 27,
    "gravity-well": 24,
    "fakeout": 13,
    "dimensional-drift": 3,
    "relay-bolt": 53,
    "dizzy": 31,
    "tailwind": 24,
    "high-gear": 147,
    "cloudburst": 11,
    "wingman": 12,
    "fast-lane": 21,
    "mosh-pit": 8,
    "thrash": 4,
    "updraft": 10,
    "trademark": 17,
    "hot-hands": 21,
    "headhunter": 19,
    "curveball": 35,
    "rendezvous": 7,
    "blaze": 12
  },
  "slots": {
    "ABILITY_1": 984,
    "GRENADE": 927,
    "ABILITY_2": 1983,
    "ULTIMATE": 124,
    "PASSIVE": 344
  },
  "ranges": {
    "position.x": [
      -8257.996,
      13877.949
    ],
    "position.y": [
      -6731.87,
      6834.674
    ],
    "position.z": [
      -328.606,
      1575.722
    ],
    "view.x": [
      -1.0,
      1.0
    ],
    "view.y": [
      -1.0,
      1.0
    ],
    "view.z": [
      -0.999998,
      0.999998
    ],
    "velocity.x": [
      -1740.927,
      1708.295
    ],
    "velocity.y": [
      -1079.11,
      1460.194
    ],
    "velocity.z": [
      -1089.765,
      856.667
    ]
  },
  "interval_ms_by_event": {
    "VCT Americas - Kickoff 2025": {
      "1000": 650,
      "1004": 52,
      "1005": 46,
      "1001": 158,
      "995": 49,
      "992": 8,
      "1002": 114,
      "29820": 1,
      "1836": 2,
      "997": 67,
      "1003": 92,
      "993": 29,
      "68611": 1,
      "1616": 1,
      "14615": 2,
      "60616": 1,
      "999": 71,
      "1007": 2,
      "1006": 26,
      "2432": 3,
      "63431": 1,
      "996": 64,
      "998": 61,
      "36930": 1,
      "74929": 1,
      "34935": 2,
      "1933": 1,
      "65931": 1,
      "2046": 2,
      "78047": 1,
      "10532": 1,
      "1534": 1,
      "11528": 1,
      "994": 42,
      "2004": 1,
      "70824": 2,
      "67826": 1,
      "63823": 1,
      "1828": 1,
      "69823": 1,
      "64828": 2,
      "8772": 1,
      "12772": 1,
      "1008": 4,
      "2382": 2,
      "4385": 2,
      "52386": 1,
      "20385": 1,
      "8877": 1,
      "1873": 1,
      "41872": 2,
      "33874": 1,
      "44206": 1,
      "41207": 1,
      "2206": 3,
      "1064": 2,
      "33490": 1,
      "41752": 1,
      "48747": 1,
      "90027": 4,
      "56031": 1,
      "12031": 1,
      "2030": 1,
      "35922": 1,
      "11923": 1,
      "1923": 1,
      "21364": 1,
      "2363": 1,
      "75149": 2,
      "2156": 2,
      "1012": 1,
      "43914": 1,
      "1912": 2,
      "22913": 1,
      "36912": 1,
      "972": 1,
      "1998": 1,
      "92880": 4,
      "1886": 1,
      "24161": 1,
      "57156": 1,
      "35164": 1,
      "37159": 1,
      "987": 3,
      "23159": 1,
      "31154": 1,
      "5158": 1,
      "18906": 1,
      "19899": 3,
      "1907": 1,
      "18330": 1,
      "37306": 1,
      "2334": 1,
      "1025": 2,
      "57785": 2,
      "51823": 1,
      "991": 3,
      "1011": 1,
      "970": 1,
      "24983": 1,
      "23011": 1,
      "1501": 2,
      "30498": 1,
      "24504": 1,
      "12645": 1,
      "15645": 1,
      "1650": 1,
      "971": 1,
      "20421": 1,
      "81448": 1,
      "17430": 1,
      "21425": 1,
      "39": 1,
      "55626": 1,
      "8623": 1,
      "56614": 1,
      "57624": 1,
      "8790": 1,
      "1015": 1,
      "8947": 1,
      "40941": 1,
      "21945": 1,
      "49939": 1,
      "1941": 1,
      "37807": 1,
      "38811": 1,
      "23807": 1,
      "1032": 1,
      "966": 2,
      "50986": 1,
      "77988": 1,
      "8993": 1,
      "37992": 1,
      "1027": 1,
      "969": 1,
      "68319": 1,
      "67322": 2,
      "66320": 1,
      "18319": 1,
      "1727": 1,
      "125490": 1,
      "55491": 2,
      "52494": 1,
      "54491": 1,
      "1665": 3,
      "45662": 1,
      "1024": 1,
      "1734": 2,
      "71736": 1,
      "70733": 1,
      "110289": 1,
      "12295": 1,
      "24298": 1,
      "47294": 1,
      "25294": 1,
      "53296": 1,
      "26300": 1,
      "28366": 1,
      "25364": 1,
      "30368": 1,
      "80745": 1,
      "111743": 1,
      "8749": 1,
      "43639": 1,
      "42667": 1,
      "1669": 1,
      "51662": 1,
      "103397": 1,
      "2402": 2,
      "92392": 1,
      "77394": 1
    },
    "VALORANT Masters - Masters Toronto": {
      "201": 39,
      "203": 406,
      "199": 89,
      "196": 137,
      "195": 184,
      "204": 113,
      "206": 19,
      "197": 46,
      "198": 53,
      "202": 39,
      "200": 72,
      "194": 14,
      "205": 30,
      "193": 18,
      "207": 5,
      "188": 3,
      "224": 1,
      "187": 4,
      "94": 1,
      "148": 1,
      "220": 1,
      "183": 1,
      "78": 2,
      "212": 1,
      "208": 1,
      "172": 4
    },
    "Game Changers NA - Split 2 2026": {
      "197": 89,
      "203": 361,
      "195": 160,
      "205": 54,
      "196": 135,
      "204": 116,
      "198": 85,
      "201": 53,
      "200": 56,
      "206": 34,
      "194": 14,
      "202": 49,
      "199": 88,
      "207": 11,
      "193": 7,
      "21003": 1,
      "133": 3,
      "148": 2,
      "210": 1,
      "102": 1,
      "125": 3,
      "188": 1,
      "117": 3,
      "156": 2,
      "192": 2,
      "180": 2,
      "179": 1,
      "1": 1,
      "218": 1,
      "157": 2,
      "208": 2,
      "191": 1,
      "19276": 1,
      "209": 1,
      "55": 1,
      "47": 1,
      "94": 4,
      "181": 1
    }
  }
}
```

Small local cast examples
```json
[{"series_id": "2748746", "game_id": "7c6d677a-1429-4e83-af6c-539ff3ea762b", "grid_event_id": "eeb550ed-5a4e-4f58-8e94-dcb4f340dc43", "in_grid": true, "occurred_at": "2025-01-18T00:08:27.719Z", "player_id": "2358", "ability": "blast-pack", "slot": "ABILITY_1", "charges_consumed": 1, "frame_before": {"offset_ms": -93, "position": {"x": 9375, "y": -890.0, "z": 750.302}, "view": {"x": 0.174961, "y": -0.984272, "z": -0.024445}, "velocity": {"x": 0, "y": 0, "z": 0}}, "frame_after": {"offset_ms": 907, "position": {"x": 9375, "y": -890.0, "z": 750.302}, "view": {"x": 0.169712, "y": -0.985311, "z": -0.018983}, "velocity": {"x": 0, "y": 0, "z": 0}}, "interpolated": {"weight": 0.093, "position": {"x": 9375.0, "y": -890.0, "z": 750.302}, "view": {"x": 0.174474, "y": -0.984371, "z": -0.023937}, "velocity": {"x": 0.0, "y": 0.0, "z": 0.0}}, "quality": "ok"}, {"series_id": "2748746", "game_id": "7c6d677a-1429-4e83-af6c-539ff3ea762b", "grid_event_id": null, "in_grid": false, "occurred_at": "2025-01-18T00:11:31.857Z", "player_id": "1193", "ability": "ruse", "slot": "ABILITY_2", "charges_consumed": 1, "frame_before": {"offset_ms": -29218, "position": {"x": 8529.975, "y": -4971.929, "z": 850.392}, "view": {"x": 0.987322, "y": -0.055726, "z": -0.148624}, "velocity": {"x": -3.75, "y": -135.938, "z": 0}}, "frame_after": {"offset_ms": 602, "position": {"x": 3724.998, "y": -1050, "z": 403.471}, "view": {"x": 0.98988, "y": -0.114873, "z": -0.083317}, "velocity": {"x": 0, "y": 0, "z": 0}}, "interpolated": {"weight": 0.9798, "position": {"x": 3822.0, "y": -1129.175, "z": 412.494}, "view": {"x": 0.989904, "y": -0.113688, "z": -0.084642}, "velocity": {"x": -0.076, "y": -2.744, "z": 0.0}}, "quality": "gap_exceeded"}]
```

## C. League of Legends
Selected series: ['2754505', '2765393', '2754338']

Event type counts across selected series

```json
{
  "game-respawned-ATierNPC": 107,
  "game-respawned-BTierNPC": 88,
  "game-respawned-STierNPC": 14,
  "game-respawned-fortifier": 4,
  "game-respawned-player": 204,
  "game-set-gameClock": 9,
  "game-set-npcRespawnClock": 252,
  "game-set-structureRespawnClock": 4,
  "game-started-gameClock": 9,
  "game-started-npcRespawnClock": 130,
  "game-stopped-gameClock": 9,
  "game-stopped-npcRespawnClock": 130,
  "game-stopped-structureRespawnClock": 32,
  "grid-ended-feed": 3,
  "grid-started-feed": 3,
  "player-!purchased-item": 46,
  "player-acquired-item": 47,
  "player-acquired-statusEffect": 18,
  "player-completed-destroyFortifier": 9,
  "player-completed-destroyNexus": 9,
  "player-completed-destroyTower": 78,
  "player-completed-destroyTurretPlateBot": 18,
  "player-completed-destroyTurretPlateMid": 3,
  "player-completed-destroyTurretPlateTop": 14,
  "player-completed-increaseLevel": 1231,
  "player-completed-slayBaron": 11,
  "player-completed-slayChemtechDrake": 1,
  "player-completed-slayCloudDrake": 4,
  "player-completed-slayElderDragon": 1,
  "player-completed-slayHextechDrake": 10,
  "player-completed-slayInfernalDrake": 4,
  "player-completed-slayMountainDrake": 10,
  "player-completed-slayOceanDrake": 4,
  "player-completed-slayRiftHerald": 9,
  "player-completed-slayRiftScuttlerBot": 42,
  "player-completed-slayRiftScuttlerTop": 40,
  "player-completed-slayVoidGrub": 54,
  "player-completed-slayVoraciousAtakhan": 9,
  "player-destroyed-base": 9,
  "player-destroyed-fortifier": 9,
  "player-destroyed-tower": 78,
  "player-killed-ATierNPC": 105,
  "player-killed-BTierNPC": 82,
  "player-killed-STierNPC": 12,
  "player-killed-player": 232,
  "player-lost-item": 852,
  "player-lost-statusEffect": 4,
  "player-multikilled-player": 38,
  "player-pickedUp-item": 9,
  "player-purchased-item": 2307,
  "player-sold-item": 108,
  "player-used-ability": 1680,
  "series-ended-game": 9,
  "series-started-game": 9,
  "team-banned-character": 90,
  "team-completed-destroyFortifier": 5,
  "team-completed-destroyTower": 22,
  "team-completed-destroyTurretPlateBot": 10,
  "team-completed-destroyTurretPlateMid": 5,
  "team-completed-destroyTurretPlateTop": 7,
  "team-destroyed-fortifier": 5,
  "team-destroyed-tower": 22,
  "team-picked-character": 90,
  "team-won-game": 9,
  "team-won-series": 3,
  "tournament-ended-series": 3,
  "tournament-started-series": 3
}
```

Observed event field paths (sampled nested arrays)

```text
action:str
actor.id:str
actor.state.game.abilities:list
actor.state.game.abilities[].id:str
actor.state.game.abilities[].name:str
actor.state.game.abilities[].ready:bool
actor.state.game.firstKill:bool
actor.state.game.id:str
actor.state.game.inventory.items:list
actor.state.game.inventory.items[].equipped:int
actor.state.game.inventory.items[].id:str
actor.state.game.inventory.items[].name:str
actor.state.game.inventory.items[].quantity:int
actor.state.game.inventory.items[].stashed:int
actor.state.game.inventory.items[].statePath:list
actor.state.game.inventory.items[].statePath[].id:str
actor.state.game.inventory:dict
actor.state.game.killAssistsReceived:int
actor.state.game.killAssistsReceivedFromPlayer:list
actor.state.game.killAssistsReceivedFromPlayer[].id:str
actor.state.game.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.game.killAssistsReceivedFromPlayer[].playerId:str
actor.state.game.kills:int
actor.state.game.loadoutValue:int
actor.state.game.money:int
actor.state.game.multikills:list
actor.state.game.multikills[].count:int
actor.state.game.multikills[].id:str
actor.state.game.multikills[].numberOfKills:int
actor.state.game.name:str
actor.state.game.netWorth:int
actor.state.game.objectives:list
actor.state.game.objectives[].completedFirst:bool
actor.state.game.objectives[].completionCount:int
actor.state.game.objectives[].id:str
actor.state.game.objectives[].type:str
actor.state.game.players:list
actor.state.game.players[].id:str
actor.state.game.players[].loadoutValue:int
actor.state.game.players[].money:int
actor.state.game.players[].name:str
actor.state.game.players[].netWorth:int
actor.state.game.players[].position.x:float
actor.state.game.players[].position.y:float
actor.state.game.players[].position:dict
actor.state.game.players[].totalMoneyEarned:int
actor.state.game.position.x:float
actor.state.game.position.y:float
actor.state.game.position:dict
actor.state.game.structuresDestroyed:int
actor.state.game.totalMoneyEarned:int
actor.state.game.weaponKills:dict
actor.state.game:dict
actor.state.id:str
actor.state.name:str
actor.state.series.firstKill:bool
actor.state.series.id:str
actor.state.series.killAssistsReceived:int
actor.state.series.killAssistsReceivedFromPlayer:list
actor.state.series.killAssistsReceivedFromPlayer[].id:str
actor.state.series.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.state.series.killAssistsReceivedFromPlayer[].playerId:str
actor.state.series.kills:int
actor.state.series.multikills:list
actor.state.series.multikills[].count:int
actor.state.series.multikills[].id:str
actor.state.series.multikills[].numberOfKills:int
actor.state.series.name:str
actor.state.series.objectives:list
actor.state.series.objectives[].completedFirst:bool
actor.state.series.objectives[].completionCount:int
actor.state.series.objectives[].id:str
actor.state.series.objectives[].type:str
actor.state.series.structuresDestroyed:int
actor.state.series.weaponKills:dict
actor.state.series:dict
actor.state.side:str
actor.state.teamId:str
actor.state:dict
actor.stateDelta.game.abilities:list
actor.stateDelta.game.abilities[].id:str
actor.stateDelta.game.abilities[].name:str
actor.stateDelta.game.abilities[].ready:bool
actor.stateDelta.game.firstKill:bool
actor.stateDelta.game.id:str
actor.stateDelta.game.inventory.items:list
actor.stateDelta.game.inventory.items[].equipped:int
actor.stateDelta.game.inventory.items[].id:str
actor.stateDelta.game.inventory.items[].name:str
actor.stateDelta.game.inventory.items[].quantity:int
actor.stateDelta.game.inventory.items[].stashed:int
actor.stateDelta.game.inventory.items[].statePath:list
actor.stateDelta.game.inventory.items[].statePath[].id:str
actor.stateDelta.game.inventory:dict
actor.stateDelta.game.killAssistsReceived:int
actor.stateDelta.game.killAssistsReceivedFromPlayer:list
actor.stateDelta.game.killAssistsReceivedFromPlayer[].id:str
actor.stateDelta.game.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.stateDelta.game.killAssistsReceivedFromPlayer[].playerId:str
actor.stateDelta.game.kills:int
actor.stateDelta.game.loadoutValue:int
actor.stateDelta.game.money:int
actor.stateDelta.game.multikills:list
actor.stateDelta.game.multikills[].count:int
actor.stateDelta.game.multikills[].id:str
actor.stateDelta.game.multikills[].numberOfKills:int
actor.stateDelta.game.netWorth:int
actor.stateDelta.game.objectives:list
actor.stateDelta.game.objectives[].completedFirst:bool
actor.stateDelta.game.objectives[].completionCount:int
actor.stateDelta.game.objectives[].id:str
actor.stateDelta.game.objectives[].type:str
actor.stateDelta.game.structuresDestroyed:int
actor.stateDelta.game.weaponKills:dict
actor.stateDelta.game:dict
actor.stateDelta.id:str
actor.stateDelta.series.firstKill:bool
actor.stateDelta.series.id:str
actor.stateDelta.series.killAssistsReceived:int
actor.stateDelta.series.killAssistsReceivedFromPlayer:list
actor.stateDelta.series.killAssistsReceivedFromPlayer[].id:str
actor.stateDelta.series.killAssistsReceivedFromPlayer[].killAssistsReceived:int
actor.stateDelta.series.killAssistsReceivedFromPlayer[].playerId:str
actor.stateDelta.series.kills:int
actor.stateDelta.series.multikills:list
actor.stateDelta.series.multikills[].count:int
actor.stateDelta.series.multikills[].id:str
actor.stateDelta.series.multikills[].numberOfKills:int
actor.stateDelta.series.objectives:list
actor.stateDelta.series.objectives[].completedFirst:bool
actor.stateDelta.series.objectives[].completionCount:int
actor.stateDelta.series.objectives[].id:str
actor.stateDelta.series.objectives[].type:str
actor.stateDelta.series.structuresDestroyed:int
actor.stateDelta.series.weaponKills:dict
actor.stateDelta.series:dict
actor.stateDelta:dict
actor.type:str
actor:dict
id:str
includesFullState:bool
revertedEventId:str
seriesState.games:list
seriesState.games[].clock.currentSeconds:int
seriesState.games[].clock.id:str
seriesState.games[].clock.type:str
seriesState.games[].clock:dict
seriesState.games[].draftActions:list
seriesState.games[].draftActions[].draftable.id:str
seriesState.games[].draftActions[].draftable.name:str
seriesState.games[].draftActions[].draftable.type:str
seriesState.games[].draftActions[].draftable:dict
seriesState.games[].draftActions[].drafter.id:str
seriesState.games[].draftActions[].drafter.type:str
seriesState.games[].draftActions[].drafter:dict
seriesState.games[].draftActions[].id:str
seriesState.games[].draftActions[].sequenceNumber:int
seriesState.games[].draftActions[].statePath:list
seriesState.games[].draftActions[].statePath[].id:str
seriesState.games[].draftActions[].type:str
seriesState.games[].id:str
seriesState.games[].nonPlayerCharacters:list
seriesState.games[].nonPlayerCharacters[].alive:bool
seriesState.games[].nonPlayerCharacters[].id:str
seriesState.games[].nonPlayerCharacters[].type:str
seriesState.games[].sequenceNumber:int
seriesState.games[].structures:list
seriesState.games[].structures[].currentHealth:int
seriesState.games[].structures[].destroyed:bool
seriesState.games[].structures[].id:str
seriesState.games[].structures[].respawnClock.currentSeconds:int
seriesState.games[].structures[].respawnClock.id:str
seriesState.games[].structures[].respawnClock.ticking:bool
seriesState.games[].structures[].respawnClock.ticksBackwards:bool
seriesState.games[].structures[].respawnClock.type:str
seriesState.games[].structures[].respawnClock:dict
seriesState.games[].structures[].type:str
seriesState.games[].teams:list
seriesState.games[].teams[].deaths:int
seriesState.games[].teams[].firstKill:bool
seriesState.games[].teams[].id:str
seriesState.games[].teams[].killAssistsGiven:int
seriesState.games[].teams[].killAssistsReceived:int
seriesState.games[].teams[].killAssistsReceivedFromPlayer:list
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].teams[].kills:int
seriesState.games[].teams[].loadoutValue:int
seriesState.games[].teams[].money:int
seriesState.games[].teams[].multikills:list
seriesState.games[].teams[].multikills[].count:int
seriesState.games[].teams[].multikills[].id:str
seriesState.games[].teams[].multikills[].numberOfKills:int
seriesState.games[].teams[].netWorth:int
seriesState.games[].teams[].objectives:list
seriesState.games[].teams[].objectives[].completedFirst:bool
seriesState.games[].teams[].objectives[].completionCount:int
seriesState.games[].teams[].objectives[].id:str
seriesState.games[].teams[].objectives[].type:str
seriesState.games[].teams[].players:list
seriesState.games[].teams[].players[].abilities:list
seriesState.games[].teams[].players[].abilities[].id:str
seriesState.games[].teams[].players[].abilities[].name:str
seriesState.games[].teams[].players[].abilities[].ready:bool
seriesState.games[].teams[].players[].alive:bool
seriesState.games[].teams[].players[].currentHealth:int
seriesState.games[].teams[].players[].deaths:int
seriesState.games[].teams[].players[].firstKill:bool
seriesState.games[].teams[].players[].id:str
seriesState.games[].teams[].players[].inventory.items:list
seriesState.games[].teams[].players[].inventory.items[].equipped:int
seriesState.games[].teams[].players[].inventory.items[].id:str
seriesState.games[].teams[].players[].inventory.items[].name:str
seriesState.games[].teams[].players[].inventory.items[].quantity:int
seriesState.games[].teams[].players[].inventory.items[].stashed:int
seriesState.games[].teams[].players[].inventory.items[].statePath:list
seriesState.games[].teams[].players[].inventory.items[].statePath[].id:str
seriesState.games[].teams[].players[].inventory:dict
seriesState.games[].teams[].players[].killAssistsGiven:int
seriesState.games[].teams[].players[].killAssistsReceived:int
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.games[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.games[].teams[].players[].kills:int
seriesState.games[].teams[].players[].loadoutValue:int
seriesState.games[].teams[].players[].money:int
seriesState.games[].teams[].players[].multikills:list
seriesState.games[].teams[].players[].multikills[].count:int
seriesState.games[].teams[].players[].multikills[].id:str
seriesState.games[].teams[].players[].multikills[].numberOfKills:int
seriesState.games[].teams[].players[].name:str
seriesState.games[].teams[].players[].netWorth:int
seriesState.games[].teams[].players[].objectives:list
seriesState.games[].teams[].players[].objectives[].completedFirst:bool
seriesState.games[].teams[].players[].objectives[].completionCount:int
seriesState.games[].teams[].players[].objectives[].id:str
seriesState.games[].teams[].players[].objectives[].type:str
seriesState.games[].teams[].players[].position.x:float
seriesState.games[].teams[].players[].position.y:float
seriesState.games[].teams[].players[].position:dict
seriesState.games[].teams[].players[].respawnClock.currentSeconds:int
seriesState.games[].teams[].players[].respawnClock.id:str
seriesState.games[].teams[].players[].respawnClock.ticking:bool
seriesState.games[].teams[].players[].respawnClock.ticksBackwards:bool
seriesState.games[].teams[].players[].respawnClock.type:str
seriesState.games[].teams[].players[].respawnClock:dict
seriesState.games[].teams[].players[].structuresDestroyed:int
seriesState.games[].teams[].players[].teamkillAssistsGiven:int
seriesState.games[].teams[].players[].totalMoneyEarned:int
seriesState.games[].teams[].players[].weaponKills:dict
seriesState.games[].teams[].score:int
seriesState.games[].teams[].structuresDestroyed:int
seriesState.games[].teams[].teamkillAssistsGiven:int
seriesState.games[].teams[].totalMoneyEarned:int
seriesState.games[].teams[].weaponKills:dict
seriesState.id:str
seriesState.teams:list
seriesState.teams[].deaths:int
seriesState.teams[].firstKill:bool
seriesState.teams[].id:str
seriesState.teams[].killAssistsGiven:int
seriesState.teams[].killAssistsReceived:int
seriesState.teams[].killAssistsReceivedFromPlayer:list
seriesState.teams[].killAssistsReceivedFromPlayer[].id:str
seriesState.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.teams[].kills:int
seriesState.teams[].multikills:list
seriesState.teams[].multikills[].count:int
seriesState.teams[].multikills[].id:str
seriesState.teams[].multikills[].numberOfKills:int
seriesState.teams[].objectives:list
seriesState.teams[].objectives[].completedFirst:bool
seriesState.teams[].objectives[].completionCount:int
seriesState.teams[].objectives[].id:str
seriesState.teams[].objectives[].type:str
seriesState.teams[].players:list
seriesState.teams[].players[].deaths:int
seriesState.teams[].players[].firstKill:bool
seriesState.teams[].players[].id:str
seriesState.teams[].players[].killAssistsGiven:int
seriesState.teams[].players[].killAssistsReceived:int
seriesState.teams[].players[].killAssistsReceivedFromPlayer:list
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesState.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesState.teams[].players[].kills:int
seriesState.teams[].players[].multikills:list
seriesState.teams[].players[].multikills[].count:int
seriesState.teams[].players[].multikills[].id:str
seriesState.teams[].players[].multikills[].numberOfKills:int
seriesState.teams[].players[].name:str
seriesState.teams[].players[].objectives:list
seriesState.teams[].players[].objectives[].completedFirst:bool
seriesState.teams[].players[].objectives[].completionCount:int
seriesState.teams[].players[].objectives[].id:str
seriesState.teams[].players[].objectives[].type:str
seriesState.teams[].players[].structuresDestroyed:int
seriesState.teams[].players[].teamkillAssistsGiven:int
seriesState.teams[].players[].weaponKills:dict
seriesState.teams[].structuresDestroyed:int
seriesState.teams[].teamkillAssistsGiven:int
seriesState.teams[].weaponKills:dict
seriesState:dict
seriesStateDelta.games:list
seriesStateDelta.games[].draftActions:list
seriesStateDelta.games[].draftActions[].draftable.id:str
seriesStateDelta.games[].draftActions[].draftable.name:str
seriesStateDelta.games[].draftActions[].draftable.statePath:list
seriesStateDelta.games[].draftActions[].draftable.statePath[].id:str
seriesStateDelta.games[].draftActions[].draftable.type:str
seriesStateDelta.games[].draftActions[].draftable:dict
seriesStateDelta.games[].draftActions[].drafter.id:str
seriesStateDelta.games[].draftActions[].drafter.statePath:list
seriesStateDelta.games[].draftActions[].drafter.statePath[].id:str
seriesStateDelta.games[].draftActions[].drafter.type:str
seriesStateDelta.games[].draftActions[].drafter:dict
seriesStateDelta.games[].draftActions[].id:str
seriesStateDelta.games[].draftActions[].sequenceNumber:int
seriesStateDelta.games[].draftActions[].statePath:list
seriesStateDelta.games[].draftActions[].statePath[].id:str
seriesStateDelta.games[].draftActions[].type:str
seriesStateDelta.games[].id:str
seriesStateDelta.games[].nonPlayerCharacters:list
seriesStateDelta.games[].nonPlayerCharacters[].alive:bool
seriesStateDelta.games[].nonPlayerCharacters[].id:str
seriesStateDelta.games[].structures:list
seriesStateDelta.games[].structures[].currentHealth:int
seriesStateDelta.games[].structures[].destroyed:bool
seriesStateDelta.games[].structures[].id:str
seriesStateDelta.games[].structures[].respawnClock.currentSeconds:int
seriesStateDelta.games[].structures[].respawnClock.id:str
seriesStateDelta.games[].structures[].respawnClock.ticking:bool
seriesStateDelta.games[].structures[].respawnClock.ticksBackwards:bool
seriesStateDelta.games[].structures[].respawnClock.type:str
seriesStateDelta.games[].structures[].respawnClock:dict
seriesStateDelta.games[].teams:list
seriesStateDelta.games[].teams[].deaths:int
seriesStateDelta.games[].teams[].firstKill:bool
seriesStateDelta.games[].teams[].id:str
seriesStateDelta.games[].teams[].killAssistsGiven:int
seriesStateDelta.games[].teams[].killAssistsReceived:int
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].teams[].kills:int
seriesStateDelta.games[].teams[].loadoutValue:int
seriesStateDelta.games[].teams[].money:int
seriesStateDelta.games[].teams[].multikills:list
seriesStateDelta.games[].teams[].multikills[].count:int
seriesStateDelta.games[].teams[].multikills[].id:str
seriesStateDelta.games[].teams[].multikills[].numberOfKills:int
seriesStateDelta.games[].teams[].netWorth:int
seriesStateDelta.games[].teams[].objectives:list
seriesStateDelta.games[].teams[].objectives[].completedFirst:bool
seriesStateDelta.games[].teams[].objectives[].completionCount:int
seriesStateDelta.games[].teams[].objectives[].id:str
seriesStateDelta.games[].teams[].objectives[].type:str
seriesStateDelta.games[].teams[].players:list
seriesStateDelta.games[].teams[].players[].abilities:list
seriesStateDelta.games[].teams[].players[].abilities[].id:str
seriesStateDelta.games[].teams[].players[].abilities[].name:str
seriesStateDelta.games[].teams[].players[].abilities[].ready:bool
seriesStateDelta.games[].teams[].players[].alive:bool
seriesStateDelta.games[].teams[].players[].currentHealth:int
seriesStateDelta.games[].teams[].players[].deaths:int
seriesStateDelta.games[].teams[].players[].firstKill:bool
seriesStateDelta.games[].teams[].players[].id:str
seriesStateDelta.games[].teams[].players[].inventory.items:list
seriesStateDelta.games[].teams[].players[].inventory.items[].equipped:int
seriesStateDelta.games[].teams[].players[].inventory.items[].id:str
seriesStateDelta.games[].teams[].players[].inventory.items[].name:str
seriesStateDelta.games[].teams[].players[].inventory.items[].quantity:int
seriesStateDelta.games[].teams[].players[].inventory.items[].stashed:int
seriesStateDelta.games[].teams[].players[].inventory.items[].statePath:list
seriesStateDelta.games[].teams[].players[].inventory.items[].statePath[].id:str
seriesStateDelta.games[].teams[].players[].inventory:dict
seriesStateDelta.games[].teams[].players[].killAssistsGiven:int
seriesStateDelta.games[].teams[].players[].killAssistsReceived:int
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer:list
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.games[].teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.games[].teams[].players[].kills:int
seriesStateDelta.games[].teams[].players[].loadoutValue:int
seriesStateDelta.games[].teams[].players[].money:int
seriesStateDelta.games[].teams[].players[].multikills:list
seriesStateDelta.games[].teams[].players[].multikills[].count:int
seriesStateDelta.games[].teams[].players[].multikills[].id:str
seriesStateDelta.games[].teams[].players[].multikills[].numberOfKills:int
seriesStateDelta.games[].teams[].players[].netWorth:int
seriesStateDelta.games[].teams[].players[].objectives:list
seriesStateDelta.games[].teams[].players[].objectives[].completedFirst:bool
seriesStateDelta.games[].teams[].players[].objectives[].completionCount:int
seriesStateDelta.games[].teams[].players[].objectives[].id:str
seriesStateDelta.games[].teams[].players[].objectives[].type:str
seriesStateDelta.games[].teams[].players[].respawnClock.currentSeconds:int
seriesStateDelta.games[].teams[].players[].respawnClock.id:str
seriesStateDelta.games[].teams[].players[].respawnClock.ticking:bool
seriesStateDelta.games[].teams[].players[].respawnClock.ticksBackwards:bool
seriesStateDelta.games[].teams[].players[].respawnClock.type:str
seriesStateDelta.games[].teams[].players[].respawnClock:dict
seriesStateDelta.games[].teams[].players[].structuresDestroyed:int
seriesStateDelta.games[].teams[].players[].teamkillAssistsGiven:int
seriesStateDelta.games[].teams[].players[].weaponKills:dict
seriesStateDelta.games[].teams[].score:int
seriesStateDelta.games[].teams[].structuresDestroyed:int
seriesStateDelta.games[].teams[].teamkillAssistsGiven:int
seriesStateDelta.games[].teams[].weaponKills:dict
seriesStateDelta.id:str
seriesStateDelta.teams:list
seriesStateDelta.teams[].deaths:int
seriesStateDelta.teams[].firstKill:bool
seriesStateDelta.teams[].id:str
seriesStateDelta.teams[].killAssistsGiven:int
seriesStateDelta.teams[].killAssistsReceived:int
seriesStateDelta.teams[].killAssistsReceivedFromPlayer:list
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.teams[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.teams[].kills:int
seriesStateDelta.teams[].multikills:list
seriesStateDelta.teams[].multikills[].count:int
seriesStateDelta.teams[].multikills[].id:str
seriesStateDelta.teams[].multikills[].numberOfKills:int
seriesStateDelta.teams[].objectives:list
seriesStateDelta.teams[].objectives[].completedFirst:bool
seriesStateDelta.teams[].objectives[].completionCount:int
seriesStateDelta.teams[].objectives[].id:str
seriesStateDelta.teams[].objectives[].type:str
seriesStateDelta.teams[].players:list
seriesStateDelta.teams[].players[].deaths:int
seriesStateDelta.teams[].players[].firstKill:bool
seriesStateDelta.teams[].players[].id:str
seriesStateDelta.teams[].players[].killAssistsGiven:int
seriesStateDelta.teams[].players[].killAssistsReceived:int
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer:list
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].id:str
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].killAssistsReceived:int
seriesStateDelta.teams[].players[].killAssistsReceivedFromPlayer[].playerId:str
seriesStateDelta.teams[].players[].kills:int
seriesStateDelta.teams[].players[].multikills:list
seriesStateDelta.teams[].players[].multikills[].count:int
seriesStateDelta.teams[].players[].multikills[].id:str
seriesStateDelta.teams[].players[].multikills[].numberOfKills:int
seriesStateDelta.teams[].players[].objectives:list
seriesStateDelta.teams[].players[].objectives[].completedFirst:bool
seriesStateDelta.teams[].players[].objectives[].completionCount:int
seriesStateDelta.teams[].players[].objectives[].id:str
seriesStateDelta.teams[].players[].objectives[].type:str
seriesStateDelta.teams[].players[].structuresDestroyed:int
seriesStateDelta.teams[].players[].teamkillAssistsGiven:int
seriesStateDelta.teams[].players[].weaponKills:dict
seriesStateDelta.teams[].structuresDestroyed:int
seriesStateDelta.teams[].teamkillAssistsGiven:int
seriesStateDelta.teams[].weaponKills:dict
seriesStateDelta:dict
target.id:str
target.state.alive:bool
target.state.completedFirst:bool
target.state.completionCount:int
target.state.currentHealth:int
target.state.destroyed:bool
target.state.equipped:int
target.state.game.alive:bool
target.state.game.currentHealth:int
target.state.game.deaths:int
target.state.game.id:str
target.state.game.loadoutValue:int
target.state.game.money:int
target.state.game.name:str
target.state.game.netWorth:int
target.state.game.position.x:float
target.state.game.position.y:float
target.state.game.position:dict
target.state.game.respawnClock.currentSeconds:int
target.state.game.respawnClock.id:str
target.state.game.respawnClock.ticking:bool
target.state.game.respawnClock.ticksBackwards:bool
target.state.game.respawnClock.type:str
target.state.game.respawnClock:dict
target.state.game.teamkillAssistsGiven:int
target.state.game.totalMoneyEarned:int
target.state.game:dict
target.state.id:str
target.state.name:str
target.state.quantity:int
target.state.ready:bool
target.state.respawnClock.currentSeconds:int
target.state.respawnClock.id:str
target.state.respawnClock.ticking:bool
target.state.respawnClock.ticksBackwards:bool
target.state.respawnClock.type:str
target.state.respawnClock:dict
target.state.series.deaths:int
target.state.series.id:str
target.state.series.name:str
target.state.series.teamkillAssistsGiven:int
target.state.series:dict
target.state.side:str
target.state.stashed:int
target.state.statePath:list
target.state.statePath[].id:str
target.state.teamId:str
target.state.type:str
target.state:dict
target.stateDelta.alive:bool
target.stateDelta.completedFirst:bool
target.stateDelta.completionCount:int
target.stateDelta.currentHealth:int
target.stateDelta.destroyed:bool
target.stateDelta.equipped:int
target.stateDelta.game.alive:bool
target.stateDelta.game.currentHealth:int
target.stateDelta.game.deaths:int
target.stateDelta.game.id:str
target.stateDelta.game.respawnClock.currentSeconds:int
target.stateDelta.game.respawnClock.id:str
target.stateDelta.game.respawnClock.ticking:bool
target.stateDelta.game.respawnClock.ticksBackwards:bool
target.stateDelta.game.respawnClock.type:str
target.stateDelta.game.respawnClock:dict
target.stateDelta.game.teamkillAssistsGiven:int
target.stateDelta.game:dict
target.stateDelta.id:str
target.stateDelta.name:str
target.stateDelta.quantity:int
target.stateDelta.ready:bool
target.stateDelta.respawnClock.currentSeconds:int
target.stateDelta.respawnClock.id:str
target.stateDelta.respawnClock.ticking:bool
target.stateDelta.respawnClock.ticksBackwards:bool
target.stateDelta.respawnClock.type:str
target.stateDelta.respawnClock:dict
target.stateDelta.series.deaths:int
target.stateDelta.series.id:str
target.stateDelta.series.teamkillAssistsGiven:int
target.stateDelta.series:dict
target.stateDelta.stashed:int
target.stateDelta.statePath:list
target.stateDelta.statePath[].id:str
target.stateDelta.type:str
target.stateDelta:dict
target.type:str
target:dict
type:str
```

First full state field paths

```text

```

Selected event examples, excluding series state and state deltas
```json
{"team-banned-character": {"id": "7565505b-13b5-4e76-80b3-f630178cad87", "includesFullState": false, "type": "team-banned-character", "actor": {"type": "team", "id": "54198", "stateDelta": {"id": "54198"}, "state": {"id": "54198", "name": "LYON", "side": "blue", "game": {"id": "54198", "money": 0, "loadoutValue": 0, "netWorth": 0, "players": [{"id": "23701", "name": "Licorice", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "23719", "name": "Oddielan", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "26878", "name": "Saint", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "23365", "name": "Hena", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "26096", "name": "Lyonz", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}], "totalMoneyEarned": 0}}}, "action": "banned", "target": {"type": "character", "id": "40cc8559-a028-35a5-a6dd-5e48c4601d66", "stateDelta": {"id": "40cc8559-a028-35a5-a6dd-5e48c4601d66", "type": "character", "name": "K'Sante", "statePath": [{"id": "40cc8559-a028-35a5-a6dd-5e48c4601d66"}]}, "state": {"id": "40cc8559-a028-35a5-a6dd-5e48c4601d66", "type": "character", "name": "K'Sante"}}}, "team-picked-character": {"id": "900bf981-8c5a-45b2-a1b0-cfd1d43503c5", "includesFullState": false, "type": "team-picked-character", "actor": {"type": "team", "id": "54198", "stateDelta": {"id": "54198"}, "state": {"id": "54198", "name": "LYON", "side": "blue", "game": {"id": "54198", "money": 0, "loadoutValue": 0, "netWorth": 0, "players": [{"id": "23701", "name": "Licorice", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "23719", "name": "Oddielan", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "26878", "name": "Saint", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "23365", "name": "Hena", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}, {"id": "26096", "name": "Lyonz", "money": 0, "loadoutValue": 0, "netWorth": 0, "totalMoneyEarned": 0}], "totalMoneyEarned": 0}}}, "action": "picked", "target": {"type": "character", "id": "5179b7c8-f751-3f66-b40d-6671d54aab37", "stateDelta": {"id": "5179b7c8-f751-3f66-b40d-6671d54aab37", "type": "character", "name": "Nocturne", "statePath": [{"id": "5179b7c8-f751-3f66-b40d-6671d54aab37"}]}, "state": {"id": "5179b7c8-f751-3f66-b40d-6671d54aab37", "type": "character", "name": "Nocturne"}}}, "player-purchased-item": {"id": "f2ca4e18-d6a9-4f11-a559-5e12155d8e76", "includesFullState": false, "type": "player-purchased-item", "actor": {"type": "player", "id": "23701", "stateDelta": {"id": "23701", "series": {"id": "23701"}, "game": {"id": "23701", "money": -450, "loadoutValue": 450, "netWorth": 0, "inventory": {"items": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686", "statePath": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686"}], "name": "Doran's Shield", "quantity": 1, "equipped": 1, "stashed": 0}]}}}, "state": {"id": "23701", "name": "Licorice", "teamId": "54198", "side": "blue", "series": {"id": "23701", "name": "Licorice"}, "game": {"id": "23701", "name": "Licorice", "money": 50, "loadoutValue": 450, "netWorth": 500, "inventory": {"items": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686", "statePath": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686"}], "name": "Doran's Shield", "quantity": 1, "equipped": 1, "stashed": 0}]}, "position": {"x": 603.0, "y": 611.0}, "totalMoneyEarned": 500}}}, "action": "purchased", "target": {"type": "item", "id": "c396e70e-8d18-3e3f-9be3-0d99b0952686", "stateDelta": {"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686", "statePath": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686"}], "name": "Doran's Shield", "quantity": 1, "equipped": 1, "stashed": 0}, "state": {"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686", "statePath": [{"id": "c396e70e-8d18-3e3f-9be3-0d99b0952686"}], "name": "Doran's Shield", "quantity": 1, "equipped": 1, "stashed": 0}}}, "player-killed-player": {"id": "0b902bc3-4f53-4c6f-a2e8-b798cba6a527", "includesFullState": false, "type": "player-killed-player", "actor": {"type": "player", "id": "27211", "stateDelta": {"id": "27211", "series": {"id": "27211", "kills": 1, "killAssistsReceived": 3, "killAssistsReceivedFromPlayer": [{"id": "killAssistsReceivedFromPlayer-24165", "playerId": "24165", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-21565", "playerId": "21565", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-24843", "playerId": "24843", "killAssistsReceived": 1}], "weaponKills": {}, "firstKill": true}, "game": {"id": "27211", "kills": 1, "killAssistsReceived": 3, "killAssistsReceivedFromPlayer": [{"id": "killAssistsReceivedFromPlayer-24165", "playerId": "24165", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-21565", "playerId": "21565", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-24843", "playerId": "24843", "killAssistsReceived": 1}], "weaponKills": {}, "firstKill": true}}, "state": {"id": "27211", "name": "Zven", "teamId": "47351", "side": "red", "series": {"id": "27211", "name": "Zven", "kills": 1, "killAssistsReceived": 3, "killAssistsReceivedFromPlayer": [{"id": "killAssistsReceivedFromPlayer-24165", "playerId": "24165", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-21565", "playerId": "21565", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-24843", "playerId": "24843", "killAssistsReceived": 1}], "weaponKills": {}, "firstKill": true}, "game": {"id": "27211", "name": "Zven", "money": 948, "loadoutValue": 2300, "netWorth": 3248, "kills": 1, "killAssistsReceived": 3, "killAssistsReceivedFromPlayer": [{"id": "killAssistsReceivedFromPlayer-24165", "playerId": "24165", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-21565", "playerId": "21565", "killAssistsReceived": 1}, {"id": "killAssistsReceivedFromPlayer-24843", "playerId": "24843", "killAssistsReceived": 1}], "weaponKills": {}, "firstKill": true, "position": {"x": 12035.0, "y": 3710.0}, "totalMoneyEarned": 3298}}}, "action": "killed", "target": {"type": "player", "id": "26096", "stateDelta": {"id": "26096", "series": {"id": "26096", "deaths": 1}, "game": {"id": "26096", "respawnClock": {"id": "33c87250-41ea-3ea2-854b-2f9089da7594", "type": "playerRespawnClock", "ticking": true, "ticksBackwards": true, "currentSeconds": 13}, "deaths": 1, "alive": false, "currentHealth": -69}}, "state": {"id": "26096", "name": "Lyonz", "teamId": "54198", "side": "blue", "series": {"id": "26096", "name": "Lyonz", "deaths": 1}, "game": {"id": "26096", "name": "Lyonz", "respawnClock": {"id": "33c87250-41ea-3ea2-854b-2f9089da7594", "type": "playerRespawnClock", "ticking": true, "ticksBackwards": true, "currentSeconds": 13}, "money": 609, "loadoutValue": 1100, "netWorth": 1709, "deaths": 1, "position": {"x": 12125.0, "y": 3249.0}, "alive": false, "currentHealth": 0, "totalMoneyEarned": 1974}}}}, "player-destroyed-tower": {"id": "3ed78cba-4881-4d97-a2c4-87c192c423ed", "includesFullState": false, "type": "player-destroyed-tower", "actor": {"type": "player", "id": "21565", "stateDelta": {"id": "21565", "series": {"id": "21565", "structuresDestroyed": 1}, "game": {"id": "21565", "structuresDestroyed": 1}}, "state": {"id": "21565", "name": "Loki ", "teamId": "47351", "side": "red", "series": {"id": "21565", "name": "Loki ", "structuresDestroyed": 1}, "game": {"id": "21565", "name": "Loki ", "money": 1519, "loadoutValue": 5100, "netWorth": 6619, "structuresDestroyed": 1, "position": {"x": 6504.0, "y": 6344.0}, "totalMoneyEarned": 6879}}}, "action": "destroyed", "target": {"type": "tower", "id": "blue-turret-mid-1", "stateDelta": {"id": "blue-turret-mid-1", "destroyed": true, "currentHealth": -5000}, "state": {"id": "blue-turret-mid-1", "type": "tower", "destroyed": true, "currentHealth": 0}}}, "player-completed-slayBaron": {"id": "45404737-32f4-465b-9ffb-edb1591e93f6", "includesFullState": false, "type": "player-completed-slayBaron", "actor": {"type": "player", "id": "24165", "stateDelta": {"id": "24165", "series": {"id": "24165", "objectives": [{"id": "slayBaron", "type": "slayBaron", "completedFirst": true, "completionCount": 1}]}, "game": {"id": "24165", "objectives": [{"id": "slayBaron", "type": "slayBaron", "completedFirst": true, "completionCount": 1}]}}, "state": {"id": "24165", "name": "Blaber", "teamId": "47351", "side": "red", "series": {"id": "24165", "name": "Blaber", "objectives": [{"id": "slayBaron", "type": "slayBaron", "completionCount": 1, "completedFirst": true}]}, "game": {"id": "24165", "name": "Blaber", "money": 1153, "loadoutValue": 7633, "netWorth": 8786, "objectives": [{"id": "slayBaron", "type": "slayBaron", "completionCount": 1, "completedFirst": true}], "position": {"x": 4648.0, "y": 10292.0}, "totalMoneyEarned": 9490}}}, "action": "completed", "target": {"type": "slayBaron", "id": "slayBaron", "stateDelta": {"id": "slayBaron", "type": "slayBaron", "completedFirst": true, "completionCount": 1}, "state": {"id": "slayBaron", "type": "slayBaron", "completionCount": 1, "completedFirst": true}}}}
```

Full state snapshots across selected series: 169. These are event driven; they do not establish a fixed tick rate.
Relevant event types absent from this sample: 
Ward-related event types observed: {}
Draft action event types observed: {'team-banned-character': 90, 'team-picked-character': 90}

## Verified Reality Check — What Is Definitely Possible vs. Impossible in This Dataset
See the observed event counts and field paths above. Findings apply to the sampled series. Full dataset absence cannot be inferred from a sample. The metadata audit covers all CSV rows. Draft order and cross-game depletion require checking event sequence and applicable tournament rules. Snapshot frequency varies with feed events and must be measured for the specific series.

## Field checks on the selected series
Counts below describe the same six sampled series. Absence in these samples does not establish absence across the dataset.

### val
Map names observed: fracture, icebox, lotus, pearl.
Counts: {'player positions in full states': 8700, 'player-damaged-player actor with game.position x,y': 3823, 'player-damaged-player actor with direct position x,y': 0, 'player-damaged-player target with game.position x,y': 3823, 'player-damaged-player target with direct position x,y': 0, 'player-damaged-player': 3823, 'player-killed-player actor with game.position x,y': 858, 'player-killed-player actor with direct position x,y': 0, 'player-killed-player target with game.position x,y': 858, 'player-killed-player target with direct position x,y': 0, 'player-killed-player': 858}.
Player keys observed in full states: abilities, alive, character, currentArmor, currentHealth, damageDealt, damageDealtSources, damageDealtTargets, damageTaken, deaths, firstKill, headshots, id, inventory, killAssistsGiven, killAssistsReceived, killAssistsReceivedFromPlayer, kills, loadoutValue, maxHealth, money, multikills, name, netWorth, objectives, participationStatus, position, roles, selfdamageDealt, selfdamageTaken, selfkills, statePath, statusEffects, structuresCaptured, structuresDestroyed, teamHeadshots, teamdamageDealt, teamdamageTaken, teamkillAssistsGiven, teamkillAssistsReceived, teamkillAssistsReceivedFromPlayer, teamkills, ultimatePoints, unitKills, weaponKills, weaponTeamkills.
Positive intervals between full states in seconds, minimum 0.130, median 28.583, maximum 776.447. This measures full state events, not position ticks.
Purchases, combat events and state fields should be checked per event before treating missing values as zero. The sample does not prove complete coverage or a continuous gold curve.

### lol
Map names observed: Summoner's Rift.
Counts: {'full states with draftActions': 339, 'player positions in full states': 3390, 'player-killed-player actor with game.position x,y': 232, 'player-killed-player actor with direct position x,y': 0, 'player-killed-player target with game.position x,y': 232, 'player-killed-player target with direct position x,y': 0, 'player-killed-player': 232}.
Player keys observed in full states: abilities, alive, character, currentArmor, currentHealth, damageDealt, damageDealtSources, damageDealtTargets, damagePerMinute, damagePerMoney, damagePercentage, damageTaken, deaths, experiencePoints, externalLinks, firstKill, id, inventory, kdaRatio, killAssistsGiven, killAssistsReceived, killAssistsReceivedFromPlayer, killParticipation, kills, killsAndAssists, loadoutValue, maxHealth, money, moneyPerMinute, moneyPercentage, multikills, name, netWorth, objectives, participationStatus, position, respawnClock, selfkills, statePath, statusEffects, structuresCaptured, structuresDestroyed, teamkillAssistsGiven, teamkillAssistsReceived, teamkillAssistsReceivedFromPlayer, teamkills, totalMoneyEarned, unitKills, visionScore, visionScorePerMinute, weaponKills, weaponTeamkills.
Positive intervals between full states in seconds, minimum 0.001, median 259.892, maximum 1476.196. This measures full state events, not position ticks.
Observed 180 ordered pick and ban events. Actor and target IDs are available in this sample. Reconstructing B1–B5 and R1–R5 requires mapping teams to sides and interpreting the event sequence. Cross game Fearless enforcement also requires the applicable competition rules and prior picks.
Purchases, combat events and state fields should be checked per event before treating missing values as zero. The sample does not prove complete coverage or a continuous gold curve.

## [Full Dataset Verified] LoL champion-repeat audit

Uses all LoL metadata, groups by series and session, and requires exactly ten distinct champion IDs per game. Zero-repeat across an entire series is consistent with Fearless restrictions but does not establish tournament rules. Invalid and unfinished games are included and must be filtered for competitive analysis. Excluded incomplete multi-game series-sessions: 1.

| Event | Zero-repeat series | Repeat series | Game 3 zero-repeat / repeat | Game 4 zero-repeat / repeat | Game 5 zero-repeat / repeat |
|---|---:|---:|---:|---:|---:|
| LCK - LCK Cup 2025 | 38 | 0 | 21 / 0 | 7 / 0 | 5 / 0 |
| LCK - Split 2 2025 | 95 | 0 | 44 / 0 | 2 / 0 | 1 / 0 |
| LCK - Split 3 2025 | 75 | 0 | 40 / 0 | 11 / 0 | 5 / 0 |
| LCS - Promotion 2026 | 7 | 0 | 7 / 0 | 2 / 0 | 0 / 0 |
| LCS - Split 1 2026 | 20 | 0 | 13 / 0 | 4 / 0 | 1 / 0 |
| LCS - Split 2 2026 | 36 | 0 | 21 / 0 | 3 / 0 | 2 / 0 |
| LCS - Split 3 2026 | 11 | 0 | 7 / 0 | 3 / 0 | 0 / 0 |
| LEC - LEC Versus 2026 | 12 | 0 | 6 / 0 | 2 / 0 | 2 / 0 |
| LEC - Spring 2025 | 53 | 0 | 23 / 0 | 7 / 0 | 2 / 0 |
| LEC - Spring 2026 | 53 | 0 | 29 / 0 | 4 / 0 | 2 / 0 |
| LEC - Summer 2025 | 30 | 0 | 17 / 0 | 7 / 0 | 1 / 0 |
| LEC - Winter 2025 | 14 | 0 | 7 / 0 | 3 / 0 | 1 / 0 |
| LTA Cross-Conference - Regional Championship 2025 | 6 | 0 | 6 / 0 | 3 / 0 | 1 / 0 |
| LTA Cross-Conference - Split 1 2025 | 7 | 0 | 4 / 0 | 0 / 0 | 0 / 0 |
| LTA North - Split 1 2025 | 10 | 0 | 4 / 0 | 0 / 0 | 0 / 0 |
| LTA North - Split 2 2025 | 24 | 0 | 13 / 0 | 4 / 0 | 2 / 0 |
| LTA North - Split 3 2025 | 22 | 0 | 14 / 0 | 7 / 0 | 3 / 0 |
| LTA South - Split 1 2025 | 10 | 0 | 8 / 0 | 0 / 0 | 0 / 0 |
| LTA South - Split 2 2025 | 24 | 0 | 16 / 0 | 5 / 0 | 0 / 0 |
| LTA South - Split 3 2025 | 22 | 0 | 16 / 0 | 5 / 0 | 2 / 0 |

Totals: {'zero-repeat series': 569, 'game 3 zero-repeat-series': 316, 'game 4 zero-repeat-series': 79, 'game 5 zero-repeat-series': 30}
