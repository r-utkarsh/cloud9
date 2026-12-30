# Check draft plans from the command line

Suppose you want to swap one pick in Game 1 and see whether your Game 4 plans still work. The CLI shows which pick caused a lockout, which plans are still available, and what you can try in place of a blocked champion. Node.js 24 runs the TypeScript files directly.

## Use a local dataset

Set `STL_DATA_DIR` or pass `--data <dir>` to read your copy of the starter data. The importer, reference checks, and validation reports use the ignored `local-data/` folder. Automated tests use generated fixtures.

```powershell
$env:STL_DATA_DIR = 'C:\path\to\stl-hackathon-2026-grid-starter'
npm.cmd run ingest
npm.cmd run validate:recall
npm.cmd run validate:references
```

To get a public Riot Data Dragon champion list for a patch, run the helper. It writes to `local-data/champions/<patch>.json`.

```powershell
node cli/ddragon-champions.ts --patch 15.11
node cli/ddragon-champions.ts --patch 15.16
```

## Try the fictional Game 4 example

Generate the fictional league and run the same pick swap as the browser demo.

```powershell
node --input-type=module -e "import { writeDemoLeague } from './cli/fearless/demo-league.ts'; writeDemoLeague('local-data/fictional-cli')"
npm.cmd run fearless -- compare --data local-data/fictional-cli --series DEMO-FINAL --team "Harbor Owls" `
  --target-game 4 --edit "G1:7=Fiora" `
  --plan "A;Side-lane pressure;Tidewall/top/Fiora,Gullwing/jungle/Vi" `
  --plan "B;Front-to-back engage;Tidewall/top/K'Sante,Halyard/support/Rakan" --blind
```

`--edit G<n>:<slot>=<Champion>` changes one pick at its recorded slot, from 1 to 20. Each `--plan "ID;Label;Player/role/Champion,..."` takes two or three assignments. The default target is Game 3. Run `npm run fearless -- help` for the full usage.

The CLI accepts case, punctuation, and common name variants. For example, it prints `MonkeyKing` as Wukong and `Nunu` as Nunu & Willump. It looks first at `--champions <file>` or the series patch file under `local-data/champions/`. That confirms the champion was in the client on the patch. Check tournament restrictions separately. If there’s no patch list, the CLI falls back to GRID’s `meta/characters.csv`, which covers champions seen in the sample and spans patches. The report tells you which source it used.

## Keep the target draft hidden

Use `--blind` when you want to check plans before seeing the target game. For Game N, the CLI looks up the previous game ID in `meta/games.csv` and reads through its `series-ended-game` event. It stops with an error if that boundary is missing. The target draft arrives before its own `series-started-game`, so the previous game’s end is the cutoff.

The CLI drops target and later metadata and roster rows before evaluation. It also drops reference rows with a valid game number at or after the target before checking the rest of the row. A game value that isn’t a positive integer still produces an error with that value, because the CLI can’t tell whether the row belongs to an earlier game. Visible rows are checked for side, kind, slot, champion, duplicate game and slot pairs, and a single match ID. A full run validates the whole file.

You can still see the target map sides from metadata, labelled `metadata only; target feed not read`. Under First Selection, either map side can pick first. Player history uses games that started before the series.

## How to read the report

- **Draft reconstruction.** The parser buffers actions until `series-started-game` and checks the game ID in `seriesStateDelta`. It undoes reversals by `revertedEventId`. For a finished draft with ten roster-verified picks and a unique slot order, it can recover omitted bans from a matching game-start snapshot or leave gaps. An independent reference can fill a slot or confirm it was empty. Use `None` for a confirmed empty ban. Earlier games must be valid and in the same session. Gaps can limit swaps and replay outcomes, and an unresolved earlier game blocks preparation.
- **Map sides.** If the feed and metadata disagree, each action shows `side?`. The reference comparison then scores kind and champion only and reports which side source agrees with the reference. Team IDs still determine who picked and banned each champion. Outside blind mode, both `inspect` and `compare` print `Game N sides: INCONCLUSIVE` for a conflict, `metadata and feed agree` when they match, or `metadata only; not checked against the feed` when the feed side is unavailable.
- **Hard Fearless.** Picks from completed games lock champions for both teams. Bans apply to their own game. You can’t pick or ban a champion twice in the same game. The CLI treats a ban on an already locked champion as illegal. The recorded drafts checked so far agree with that assumption. A swap replaces one pick and stops at the first conflict.
- **Availability and replay.** First the report checks earlier lockouts and shows the source of a block. A recorded replay credits picks and bans to the team that made them. After the first pick conflict, later actions are shown for reference. If your team picked a champion but a different teammate played it, the assignment is `NOT AS PLANNED` (MISMATCH). If the roster leaves the player unknown, the assignment is UNKNOWN and the team-level result still appears.
- **Repairs.** Replacements come from the player’s prior games, ordered by prior count with champions freed by the edit appended. The report shows earlier bans by game, slot, and team, plus opponent usage with its denominator. `0 observed` means the player has history with zero games on that champion. `no prior history (unknown)` means there’s no sample for that player. Earlier bans are useful context and leave the champion available for a later game. Look under “against stated response” for confirmed denials. In blind mode the evidence comes from earlier drafts and pre-series history.

History comes from `meta/rosters.csv` for valid finished games. Rows marked `inactive` and rows without a champion are skipped. You supply the roles because the roster lacks that field. The counts describe familiarity.

## Check a reference or run validation

Use `--reference` with an independently checked CSV named after the local series ID. The reference audit finds these under `local-data/`. The Leaguepedia helper groups games by `MatchId`. If a team and date return multiple matches, it lists the IDs, teams, and game numbers so you can select one with `--match <MatchId>`. The CSV includes a `match` column. Its `side` comes from `ScoreboardGames`, since `PicksAndBansS7` lists the teams in pick order.

To run the random-edit comparison, pass a local JSON array to `npm.cmd run validate:random-edits -- <cases.json>`. Each case has a `seriesId`, a `planningTeam`, and two fixed `plans` in the browser format. To include the matched comparison, set `targetedEdit` with `gameNumber`, `slot`, and `champion`. The command uses the local archive and writes its report under `local-data/validation/`.

```powershell
npm run test:cli
npm run typecheck:cli
```
