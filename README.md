# Fearless Draft Lab

You’re preparing for Game 4 of a hard-Fearless League of Legends series. Both teams have already used 30 champions. Fearless Draft Lab shows which options are still open and what happens to your Game 4 plans if you change an earlier pick.

## Try the fictional sample

[Open the hosted fictional demo](https://utkarshrast0gi.me/cloud9/) and click **Load Game 4 example**. The teams, matches, and player history in this build are generated for the demo.

Start with the remaining player pools. You can narrow them by role or history patch. In **Ban pressure**, add a ban to see what it takes away from both teams. Then click **Compare plans** to try the prefilled pick swap. Switch between **Original draft** and **After edit** to see which plans and shortlist entries are affected. When you’re ready, **Reveal recorded draft** loads the fictional Game 4 replay.

To run the sample locally, use Node.js 24.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run demo
```

Open http://127.0.0.1:4174/ and load the same example. This command creates a temporary fictional league with a five-game final and runs the local workspace against it.

## Use your local GRID data

Use Node.js 24 and point the workspace to your copy of the GRID starter dataset.

```powershell
npm.cmd install
$env:STL_DATA_DIR = 'C:\path\to\stl-hackathon-2026-grid-starter'
npm.cmd run dev
```

Open the localhost URL Vite prints. If the dataset is next to the repository in a folder named `stl-hackathon-2026-grid-starter`, you can skip setting `STL_DATA_DIR`.

1. Search by team, event, date, or series ID. Choose the series, the team you’re planning for, and the target game.
2. Enter two to six plans. Each takes two or three assignments with distinct players, roles, and champions. To try an alternative scenario, pick one earlier slot and enter a replacement champion.
3. Click **Compare plans**. You’ll see availability before and after the edit, the source of each lockout, and possible replacements from the player’s history. If the swap is illegal, the app shows the first conflict.
4. Click **Reveal recorded draft** to watch the recorded picks and bans play out under the edited lockouts. If a pick conflicts, the later slots are shown for reference.

For a reusable local preset, add `local-data/example.json` with a `label`, `selection`, `edit`, and `plans`. Your preset and GRID files stay local.

The browser uses the same draft rules as the CLI. You supply the player roles, and prior usage counts show how familiar a player is with a champion. If GRID leaves out bans but the picks can be verified, the ledger can still show pick lockouts. You can add a verified CSV under `local-data/references/` to recover missing bans when the records agree. Gaps can limit which edits or replay outcomes the app can verify. [Reference CSV instructions](cli/README.md)

Run `npm.cmd run ingest` with your dataset configured to enable **Game 3+ shift** and historical **Evidence**. The importer writes `local-data/drafts.json`. Use `npm.cmd run validate:recall` for the held-out comparison and `npm.cmd run validate:references` to check locally supplied CSV references. The fictional Pages build includes its own generated history.

## Prepare for an upcoming series

Choose **Plan upcoming series** and pick the teams and series format. Set a history cutoff if you need one. The selected date starts at midnight UTC, so only games before it count.

You can check plans for Game 1 right away. As games finish, add the picks and bans for both teams. Choose who picked first for each draft. Under First Selection, that can be the red-side team. **Update preparation** validates what you entered and moves you to the next game. You can compare plans using those picks or try changing one earlier pick.

The browser saves player roles by team and player across both modes. In upcoming mode, click **Update preparation** to save a role change. Drafts, plans, ban shortlists, and response notes stay in the open tab or series.

Use **Earlier drafts** when you need the slot or phase of an earlier ban. **Pick cost and denial** shows how much prior champion usage a pick would remove from each team in later games. **Print prep sheet** carries the chosen scenario, history patch, ban shortlist, and response note onto one page for the demo. [Product brief](docs/PRODUCT.md)

## Run the checks

```powershell
npm.cmd run test:cli
npm.cmd run lint
npm.cmd run build
npm.cmd run build:pages
npx.cmd playwright install chromium
npm.cmd run test:browser
```

The browser tests use fictional data and cover the local server and the Pages build. GitHub Actions runs the checks on pull requests and pushes to `master`. It can also publish the fictional build and test the deployed site. [Release setup](TOOLING.md#github-pages)

[Analysis and validation](METHODOLOGY.md) · [Build and release](TOOLING.md) · [CLI commands](cli/README.md)

## License

The code is available under the [MIT License](LICENSE). Use your own copy of the GRID dataset for local analysis.
