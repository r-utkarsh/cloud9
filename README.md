# Fearless Draft Lab

A local browser workspace for League of Legends hard Fearless draft planning. Pick a series, change one earlier pick, and compare your plans for a later game.

## Try the fictional sample

[Open the hosted fictional demo](https://r-utkarsh.github.io/cloud9/). It uses the same analysis in the browser and loads the recorded draft when you reveal it. The published build uses generated fictional records.

Use Node.js 24. The sample generates a temporary fictional league with a five-game final and uses the same browser workspace and analysis as the GRID workflow.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run demo
```

Open http://127.0.0.1:4174/ and choose **Load Game 4 example**. In the series ledger, inspect both teams’ remaining pools, open **Ban pressure** for earlier bans and candidate bans, and review the picks that locked champions in Games 1–3. Select **Compare plans** to apply the pick swap. Switch between **Original draft** and **After edit** in the ledger to see which pools change. **Reveal recorded draft** loads the fictional Game 4 replay.

## Run the workspace

Use Node.js 24 and the local GRID starter dataset.

```powershell
npm.cmd install
$env:STL_DATA_DIR = 'C:\path\to\stl-hackathon-2026-grid-starter'
npm.cmd run dev
```

Open the localhost URL Vite prints. Set the dataset path to your own copy. The environment variable is optional if the dataset lives beside the repository as `stl-hackathon-2026-grid-starter`.

1. Search by team, event, date, or series ID. Choose a series, planning team, and target game.
2. Select an earlier pick and enter its replacement. Enter two to six plans with two or three distinct player, role, and champion assignments each.
3. Select **Compare plans**. The blind result shows original and edited availability, lockout sources, and repair evidence from earlier games and pre-series player history. An illegal edit identifies the first conflict.
4. Select **Reveal recorded draft** when you want to see the historical picks and bans replayed under the edited lockouts. If the replay hits a conflict, later slots are reference only.

For a local preset, provide an example in `local-data/example.json` with a `label`, `selection`, `edit`, and `plans`. The local example and GRID files stay outside the fictional Pages build.

The workspace reuses the CLI analysis. Player roles are coach-stated, and prior usage counts describe familiarity. When a local independent reference is available, the footer shows matching draft actions. The app serves results locally from your dataset and keeps the source files outside the built frontend.

## Check the project

```powershell
npm.cmd run test:cli
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Keep the local dataset configured for preview. See [CLI usage](cli/README.md) for command-line workflows.

## License

Project code is available under the [MIT License](LICENSE). Supply your own GRID dataset for the local workspace.
