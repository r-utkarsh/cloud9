# Fearless plan-survival CLI (Category 2 prototype)

Answers one coaching question for a single series: **if one pick in Game 1 or Game 2 changes, which Game 3 plans
still work, what breaks them, and what could be rehearsed instead?**

No dependencies beyond the repo's existing dev tooling: Node 24 runs the TypeScript files directly, and tests use `node:test`.

## Data

GRID data is read in place from `STL_DATA_DIR` (or `--data <dir>`), never copied into the project. Independent pick/ban
references and validation notes go to `local-data/`, which is git-ignored. Automated tests use invented teams and champions only.

```powershell
$env:STL_DATA_DIR = 'C:\Users\utkar\Documents\stl-hackathon-2026-grid-starter'
```

## Commands

Case 1 (reference case, series 2796222):

```powershell
node cli/leaguepedia-reference.ts --date 2025-06-15 --team Cloud9 --out local-data/references/2796222.csv
npm run fearless -- compare --series 2796222 --team "Cloud9 Kia" --edit "G1:17=Alistar" `
  --plan "A;Front-line hard engage;Vulcan/support/Alistar,Thanatos/top/Gnar" `
  --plan "B;Roam/pick engage;Vulcan/support/Rakan,Loki/mid/Taliyah" `
  --reference local-data/references/2796222.csv
```

Case 2 (pre-registered validation, series 2842357). Run the blind commands first, before looking at Game 3:

```powershell
node cli/leaguepedia-reference.ts --date 2025-08-16 --team Cloud9 --out local-data/references/2842357.csv
npm run fearless -- inspect --series 2842357 --team "Cloud9 Kia" --blind --reference local-data/references/2842357.csv
npm run fearless -- compare --series 2842357 --team "Cloud9 Kia" --edit "G1:19=Rakan" `
  --plan "A;Engage support + top carry;Vulcan/support/Rakan,Thanatos/top/Ambessa" `
  --plan "B;Jungle-mid skirmish;Blaber/jungle/Vi,Loki/mid/Yone" --blind
# then the same compare without --blind and with --reference local-data/references/2842357.csv
```

Checks:

```powershell
npm run test:cli        # synthetic node:test suites
npm run typecheck:cli   # tsc -p tsconfig.cli.json (also part of tsc -b)
```

`npm run fearless -- help` prints usage. `--edit G<n>:<slot>=<Champion>` replaces the pick at draft slot `<slot>` (1-20 in
recorded order). `--plan "ID;Label;Player/role/Champion,..."` takes two or three assignments. `--target-game` defaults to 3.

## What it does

- **Parse** (`fearless/parse.ts`): drafts are buffered until the next `series-started-game` and must carry that game's id in
  `seriesStateDelta`. Reversals are undone only through `revertedEventId`; otherwise the draft is unresolved. Twenty actions,
  10/10 picks/bans and `draftActions` sequence 1..20 are validation checks, not splitting rules. Feed sides and metadata sides
  are kept separately and mismatches are flagged, never flipped. Games 1..N-1 must be complete, valid and in the same session.
- **Rules** (`fearless/rules.ts`): hard Fearless. Picks in completed games lock the champion for both teams, and ordinary bans
  apply to their own game. A champion cannot be picked or banned twice in a game, and a ban of an already locked champion is
  treated as illegal (an assumption that no replayed real draft contradicted). An edit replaces exactly one pick and stops at
  the first conflicting slot.
- **Plans** (`fearless/plans.ts`): the plans get two separate evaluations. (1) Availability after the Game 1-2 lockouts,
  naming the locking pick. (2) Replay against the recorded Game 3 draft, crediting each ban or pick to the team that made it.
  After the first conflict under edited lockouts, later actions are reference evidence only. Earlier bans and prior opponent
  usage are reported separately as possible-denial evidence. Repairs are the same player's prior champions, including any
  champion the edit freed.
- Player-champion counts come from `meta/rosters.csv` (finished, valid games before the series). Roles are coach-stated,
  because rosters carry no role column, so role fit is reported as unknown. Nothing is a win prediction.
