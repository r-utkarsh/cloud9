# Cloud9 Kiro chat handoff

Scope: Summaries from the four visible Cloud9 chats, not verbatim transcripts. Some context was compacted, so omissions are possible. Treat tests, backlog and deployment claims as historical unless reverified. Inspect the current repository and newer documents before deciding what remains.


## Chat: Define the final product

### Scope and provenance

This thread asked what the finished product would look like given a pasted planning document. The available conversation includes that document, a visual mockup, and a follow-up asking whether access to IntelliJ would allow the assistant to build it continuously until done. Other Cloud9 chats and any intervening project work are unavailable in this thread. The planning document describes historical checks and decisions dated December 16, 2026. Its claims have not been independently reverified against the current project in this thread.

### Product vision

Fearless Ledger is a League of Legends coach-facing draft preparation workspace for Games 3–5 of a best-of-five series under Hard Fearless rules. The central question is which planned champion combinations remain available after earlier games, and how the opponent might deny them. A coach selects an opponent, examines role-specific historical pools, simulates or replays Games 1–2, checks surviving plans and opponent tendencies, considers Game 3 bans, and can produce a one-page prep sheet if scope permits.

Only picks lock champions for both teams across the series. Bans can repeat and do not lock champions. The interface should make lockouts and changes visible, show sample sizes with historical claims, and expose supporting games and exclusions. Historical comfort and denial flags describe observed behavior, with no implied win-rate effect or guarantee.

### Expected screen and interactions

- One coherent screen moves from opponent and series format to role pools, the series simulator, Game 3+ shifts, ban impact and evidence. A plan-survival comparator is an important addition from the later validation.
- Role pools show champion counts, sample size and last-played patch when available. The plan proposes role and patch filters, a league baseline, and an insufficient-data state for fewer than three games. Game 3+ shift cells show their denominators and fall back to the league baseline when n is below five.
- The simulator supports entering or replaying earlier picks and editing a single action with legality replay. Used champions appear greyed or struck through. Coaches can define two or three plans using champion and role, then see each plan's availability after edits.
- Denial flags cover champions the opponent banned earlier and champions their players have previously played. These flags indicate possible denial, without asserting that the opponent will take the action.
- The shift panel compares Games 1–2 with Games 3–5, including previously played comfort versus new picks and early versus late pick slots. Show a league baseline and counts.
- Ban impact shows the share of the opponent's remaining observed picks removed by a candidate ban, such as 4/11, with ties visible. Evidence opens into the counted games with series IDs and dates and excluded games with reasons.
- The original blueprint included print/PDF prep-sheet export as a signature workflow endpoint. The delivery plan later made export optional if the December 29 scope-cut trigger fires.

### Example and mockup

The supplied validation describes LTA North 2025 Split 2 Playoffs Final, GRID series 2796222, FlyQuest 3–2 Cloud9 Kia, June 15, patch 15.11. It reports a Game 1 change from Vulcan's Rell to Alistar, legal through Game 2, which blocks the Alistar + Gnar frontline plan for Game 3 and leaves Rakan + Taliyah available. FlyQuest's earlier Taliyah bans and Busio's Rakan history illustrate denial risk. Rell becomes free. The real Game 3 contained Alistar and Gnar. Plan selection occurred after Game 3 was visible, although the document says Plan A followed a mechanical prior-frequency rule. This is evidence of plan availability changing, with generalization, win effects and coach time savings unproven.

The assistant created an interactive conversation mockup using synthetic Atlas versus Northstar data. It showed a series board, Original Rell versus What-if Alistar buttons, a blocked frontline plan and an available mid–support catch plan, plus role pool, Game 3+ shifts, ban impact and evidence views. The sample opens in the changed scenario. The synthetic counts are illustrative. The mockup was saved at C:\\Users\\utkar\\.codex\\visualizations\\2026\\12\\17\\01a282a7-91ec-78f1-8ee9-50f9a60ab518\\fearless-ledger.html. Static and scripted interaction checks passed for that mockup; browser rendering was not verified. This preview is separate from the project application.

### Decisions and constraints from the pasted plan

- The document records the user's choice of Category 2, B1 Fearless Ledger. A1 Setup Fingerprint was the backup. Draft Branch Board became a possible subfeature, and the win-percentage predictor was eliminated. Category crowding was a hypothesis.
- The proposed stack is the existing Vite, React and TypeScript app, with Tailwind planned. Static JSON and pure TypeScript logic support the workflow. The plan envisages Node 24 offline ingest and no backend.
- The planned ingest reads authorized GRID data from `$STL_DATA_DIR`, including `meta/games.csv`, `lol/series.csv` and compressed LoL event files. Filter finished, session-valid games, reconcile sides with `team1_side`, undo reversal events, key teams by actor ID, and treat champion names as open strings.
- The later validation superseded the initial fixed-20-event-chunk idea with game boundary events such as `series-started-game`, `team-won-game` and `series-ended-game`, validating 20 draft actions per game. Role mapping needs a separate position source because `meta/rosters.csv` reportedly lacks roles.
- The document reports 307 clean series reaching Game 3+, a median of 13 per team, and 28 for Cloud9 Kia. It reports mirrored side labels in 9/70 sampled games and a 60/60 action match for the golden series' first three games against Leaguepedia. Full-ingest yield and broader quality remain to be established from this thread.
- The document describes GRID license restrictions on distributing data or derivatives, with judge/organizer and hackathon-demo allowances, and uncertainty about public hosting and video. Its default public demo uses clearly labelled seeded synthetic fixtures, while local mode requires authorized data. Written clarification from organizers was planned. The repository should exclude local data, secrets and personal IDE settings, with reviewed configuration only.
- The plan calls for public repository and root OSS license, judge-accessible build or website, public YouTube video under three minutes, methodology and tooling explanation. JetBrains IDE, Junie or Air usage should be documented for the bonus. The proposed `AI_SHOWCASE.md` records AI proposals, debugger findings, corrections and validation, including draft grouping and the public-data boundary.
- The document gives a January 12, 2027, 11:00 AM PT deadline and a January 11 IST evening internal submission target. Its December 16–January 12 schedule and hour estimates are historical planning assumptions. It sets a December 29 simulator scope-cut trigger.

### Planned validation and remaining work

The plan proposes a per-series TypeScript CLI prototype with parser, Fearless rules, plan comparator and synthetic tests as the initial milestone. Full dataset ingest was explicitly deferred at that milestone. Subsequent work listed includes validated ingest and local draft output, tendency engine, series legality, UI, synthetic generator, release gate, deployment, fresh-clone checks, submission materials and tooling evidence. The plan specifies a 30-game hand-check, a held-out recall@10 comparison against league baseline, and validation of excluded and mirrored games. Actual current completion of these items is unknown in this thread.

Relevant planned paths include `local-data/drafts.json`, `AI_SHOWCASE.md`, `README`, `LICENSE`, `.gitignore`, `.idea/workspace.xml`, `.idea/shelf/`, `.air/`, and `.junie/`. The pasted plan references `npm run ingest -- --data <path>`, a validation report, and a release-gate scan of the repository, history and `dist/`. The exact current repository structure and implementation status were not inspected here.

### User preference and boundaries

The user wanted to understand the final product visually. In the follow-up, the user asked whether granting IntelliJ access would allow the assistant to build the project without stopping until done. The assistant answered that project-file and terminal access would suffice for end-to-end building, testing, fixes and verification, subject to session limits and permissions for deployment or external submissions. That exchange established a preference for sustained autonomous execution. This thread did not authorize implementation, deployment or submission, and no project application changes were made here.

## Chat: Explain coach test case file

The user asked for an explanation of `local-data/validation/coach-test/case-A-2-cli.md`. The quoted instructions called for the user or a teammate to recruit a coach or draft analyst, facilitate a 15-minute session, let the coach make independent draft decisions, and send the session notes afterward. The assistant explained that independent means the coach decides without being told the answer.

The user said they could not find a coach at that time. The assistant suggested a self-run 15-minute practice: make decisions without looking at suggested answers, record each decision and why, and note uncertainties. Label those notes as the user's decisions, not an independent coach review. The chat does not establish that either session occurred.

## Chat: Read chat handoff file

**Status at the last verified checkpoint:** The core coaching workflow built successfully in a clean source copy. It passed 85 CLI tests and four browser tests. The refreshed source and fictional-demo ZIPs were created, and the extracted demo passed its three applicable browser tests. This handoff uses the conversation and its recorded tool results. Changes to the workspace, live site, or organizer status after that checkpoint are unverified.

The local workspace root is `C:\Users\utkar\cloud9`. File paths below are absolute Windows paths.

### User requests and scope

1. Read and understand `C:\Users\utkar\cloud9\local-data\CHAT_HANDOFF.md`.
2. Read the Desktop analysis `C:\Users\utkar\Desktop\Analyze_Fearless_Led_20261220-175445.md`, compare its pending items with the current implementation, and continue the build.
3. Complete what remained in the analysis table. The user then expanded the request to the **full analysis**, including work outside the table, and asked which items still depended on their approval or an organizer response.
4. The user reported switching to **auto review**. This concerned sandbox approvals. Publication and outbound messages still had their own approval decisions.
5. Check for additional product gaps, read the Junie roadmap, write a file describing the finished product, and build the missing pieces.

The first two source documents are known by path. Their full text is unavailable in this handoff context, so the original analysis cannot be reconciled line by line here. The prior work refers to a local full-analysis checklist and a separate table checklist.

- Chat handoff — `C:\Users\utkar\cloud9\local-data\CHAT_HANDOFF.md`
- Desktop analysis — `C:\Users\utkar\Desktop\Analyze_Fearless_Led_20261220-175445.md`
- Full-analysis checklist — `C:\Users\utkar\cloud9\local-data\submission\full-analysis-checklist.md`
- Table checklist — `C:\Users\utkar\cloud9\local-data\submission\table-checklist.md`

### Roadmap and product decisions

The Junie roadmap selected **Fearless Ledger** for League of Legends. Its coaching workflow is to select an opponent, enter or replay earlier drafts, see both teams’ remaining champion pools by role, study how the opponent drafts in Game 3 and later, shortlist bans for the next game, and take a one-page prep sheet into a draft discussion. The prep sheet was optional in the roadmap and became part of the implemented flow.

The product brief defined two entry points. **Recorded series** supports blind preparation and an explicit reveal of the target draft. **Upcoming series** supports coach-entered picks and bans, a best-of-three or best-of-five format, and a pre-series history cutoff. Both use hard-Fearless lockouts. A pick in an earlier game locks that champion for both teams. A ban applies to its own game. Player roles are coach-assigned, and historical usage counts describe familiarity.

The brief prioritized the gap between scouting and a decision the coach can carry forward. It called for role and patch filters, a five-ban shortlist with impact on both teams, plan conflicts under the original and edited drafts, and a printed record of those choices. The response note was implemented as one coach-authored “if they do this, we respond this way” branch.

- Junie roadmap — `C:\Users\utkar\cloud9\.junie\plans\c9-hackathon-strategy-fearless-ledger.md`
- Product brief — `C:\Users\utkar\cloud9\docs\PRODUCT.md`
- Methodology — `C:\Users\utkar\cloud9\METHODOLOGY.md`

### Work completed and reported

| Area | State at the last checkpoint |
|---|---|
| Series setup and comparison | Earlier work delivered recorded-series selection, upcoming-series entry and validation, saved player roles shared across modes, single-pick edits, plan comparison, repair evidence, and blind replay reveal. Upcoming prep can retain the last valid result while entries are corrected. |
| Remaining pools | Added a role filter and a history patch filter. The role filter narrows the visible rows and their displayed totals. The patch filter recomputes eligible counts, denominators, and ledger familiarity scores. Earlier picks still drive lockouts. Samples below three prior games are labelled insufficient. |
| Ban planning | Added a shortlist of up to five distinct champions, selectable from the catalog or candidate list. It shows affected player–champion comfort options against each team’s open total and flags compared plans that require a shortlisted champion. Switching scenarios can make a selected ban inactive, with the earlier game and slot shown as the reason. The impact assumes the selected bans have occurred by the time the plan is attempted. |
| Earlier drafts and evidence | Added expandable earlier bans with source slots and phases. Fixed phase classification for partial drafts by using the action slot, including when only a second-phase ban is entered. Added earlier draft, action, and issue counts plus visible draft diagnostics. The existing Game 3+ view compares the opponent with a league baseline and shows included and excluded games. |
| Prep sheet | The browser print view includes the selected scenario, history patch, shortlist, team impact, plan status, response note, and evidence counts. Shortlists and notes are scoped to the target game in the open series. |
| Local release artifacts | Refreshed the source ZIP and portable fictional demo. The source ZIP was checked against the verified source copy. Earlier work also reported a fictional pitch, a Devpost draft, release notes, and a coach timing protocol. The pitch and submission drafts were prepared before the latest product additions, so their coverage of those additions is unverified. |

### Verification recorded in the chat

- **Clean source copy:** An offline dependency install succeeded. Lint, CLI type checking, the normal production build, and the fictional Pages build passed. **85 CLI tests** passed, including regression checks for patch-scoped history and second-phase bans in partial drafts.
- **Browser suite:** **Four tests passed.** The fictional Game 4 flow covered patch and role filters, earlier ban phases, evidence counts, shortlist conflicts across scenarios, and the response note. It produced a **one-page A4 PDF for that fixture**. The recorded Game 4 resource was first requested on reveal. The other browser cases covered upcoming-series entry on a narrow touch screen, role persistence across modes and reload, and Game 1 plan checks through the local workspace server.
- **Packaged demo:** The source ZIP contained 100 files and the demo ZIP contained 64. The extracted demo passed all **three applicable browser tests**. The local-server-only case was skipped in the static package check.
- **Release scans:** The structural scan passed for the fictional build. The separate data-aware scan found **zero exact GRID series-ID matches in the current source and build**, **225 team or player name matches** there, and **34 additional exact-ID findings in reachable older history**. Some name findings overlap with champion names or the project name. The data-aware gate still reported failure.
- **Research evidence from earlier work:** The reported held-out recall@10 was **24.8% for the comfort method and 26.1% for the league baseline**, below the roadmap’s improvement target. A scripted workflow rehearsal and timing materials were reported ready. The observed coach timing study remains outstanding. The chat does not establish the final count for the roadmap’s proposed manual audit of 30 games.

Verification files

- Clean-source check log — `C:\Users\utkar\cloud9\local-data\submission\fresh-source-check.txt`
- Browser tests — `C:\Users\utkar\cloud9\cli\browser-smoke.mjs`
- Ledger regression tests — `C:\Users\utkar\cloud9\cli\fearless\ledger.test.ts`
- Package checksums — `C:\Users\utkar\cloud9\local-data\submission\release\sha256.txt`

### Files for the next Kiro session

| File or artifact | Relevance |
|---|---|
| `C:\Users\utkar\cloud9\README.md` and `C:\Users\utkar\cloud9\METHODOLOGY.md` | Run instructions, local GRID setup, data inclusion rules, and interpretation of scores. |
| `C:\Users\utkar\cloud9\src\App.tsx`, `C:\Users\utkar\cloud9\src\SeriesLedger.tsx`, and `C:\Users\utkar\cloud9\src\UpcomingSeries.tsx` | Workspace entry points, scenario selection, filters, ledger navigation, and manual draft entry. |
| `C:\Users\utkar\cloud9\cli\fearless\history.ts`, `C:\Users\utkar\cloud9\cli\fearless\ledger.ts`, and `C:\Users\utkar\cloud9\src\workspace-input.ts` | Patch-specific counts, ledger calculations, and revival of serialized history maps. |
| `C:\Users\utkar\cloud9\src\BanPlanner.tsx`, `C:\Users\utkar\cloud9\src\ban-shortlist.ts`, `C:\Users\utkar\cloud9\src\PrepSheet.tsx`, and `C:\Users\utkar\cloud9\src\ScoutingView.tsx` | Shortlist controls, impact calculation, branch note, print output, and evidence. |
| `C:\Users\utkar\cloud9\local-data\submission\release\fearless-draft-lab-source.zip` and `C:\Users\utkar\cloud9\local-data\submission\release\fearless-draft-lab-fictional-demo.zip` | Verified local release artifacts. The portable demo uses generated match records. |
| `C:\Users\utkar\cloud9\local-data\submission\release-decisions.md`, `C:\Users\utkar\cloud9\cli\release-gate.ts`, and `C:\Users\utkar\cloud9\local-data\submission\coach-timing-protocol.md` | Publication decisions, scan implementation, and the study procedure. |

### Remaining development, decisions, and blockers

- **Optional product extensions:** A multi-branch draft tree and first-objective timing remain open. The current response note covers one branch. The core coaching workflow had no reported implementation blocker at the last checkpoint.
- **Validation:** The timed comparison against the raw-list or spreadsheet workflow needs a coach participant or explicit approval to contact one. The held-out result remains below target. Reporting should preserve those measured outcomes and the scope of the fictional browser checks.
- **Source release:** The 225 name matches still need review. The owner needs to choose whether to replace the existing repository history or release from a separate clean-history repository. The existing refs were kept in place. There were numerous uncommitted changes in the workspace at the last checkpoint, so the tested ZIP is evidence of the source snapshot used for verification.
- **Pages publication:** The local release notes reported that the live site used the `gh-pages` branch root and that the GitHub About description, homepage, and topics had been updated earlier. The prepared GitHub Actions route requires publishing reviewed source, switching Pages to Actions, and enabling `ENABLE_PAGES_DEPLOY`. A prior credential reportedly lacked workflow write scope. Publishing only the fictional static artifact to the existing Pages branch was also documented as an option. The live site’s current configuration and version are unverified.
- **Organizer and submission:** Sending the drafted license clarification needs user authorization. Public use of real-data material awaits written organizer guidance. YouTube upload and final Devpost submission also need user authorization, and the submission draft expects a public YouTube URL. The roadmap records a submission timing target. The current official deadline, organizer response, and submission status are unverified. License clarification draft — `C:\Users\utkar\cloud9\local-data\submission\license-clarification-request.md`. Devpost draft — `C:\Users\utkar\cloud9\local-data\submission\devpost-draft.md`.

## Chat: Progress update and next steps

# Kiro CLI handoff — Fearless Draft Lab

## Project and scope

Fearless Draft Lab is a League of Legends hard-Fearless draft-prep workspace for the Cloud9 × JetBrains hackathon. The repository is `C:\Users\utkar\cloud9` and uses TypeScript, React, Vite, and a shared CLI analysis engine. Project code is MIT licensed. Local GRID data and the public fictional demo have separate release considerations.

The user first requested a refreshed two-case coach packet with repair warnings and a spoiler-free blind stage. They then asked for a Case B demo showing the exact lockout source beside the repair evidence, followed by a general browser workspace where they could choose a series, change an earlier pick, and compare their own plans. Later requests covered browser and edge-case testing, a defensive security review, MIT publication of the fictional demo, visual redesign, and continuation of Junie’s interrupted Game 4 ledger work. The user explicitly wanted the agent to test the browser flows and live link itself.

This handoff consolidates the chat and `local-data/CHAT_HANDOFF.md`. The newer `local-data/submission/full-analysis-checklist.md`, `local-data/submission/release-decisions.md`, `local-data/submission/fresh-source-check.txt`, and `docs/PRODUCT.md` supersede several older backlog entries. This handoff turn only inspected files. The running app, Git refs, and live deployment were last verified during earlier work.

## Product behavior to preserve

- **Recorded workspace.** A coach selects a series, planning team, and target game, then changes one earlier pick and compares custom plans. Plans specify players, roles, and champions. The original browser editor supported two to six plans with two or three assignments each. Errors identify the earlier action that fails. Blind results show original versus edited availability, the exact lock source, and suggested single-champion repairs with prior usage and earlier bans attributed to the correct team.
- **Blind and recorded evidence.** Hard Fearless carries completed-game picks forward as lockouts for both teams. Ordinary bans apply to their own game. Blind analysis uses eligible earlier drafts and pre-series history, plus known target-side information such as first pick. Recorded replay is an explicit reveal and shows who picked or banned each relevant champion and at which slot. A recorded ban that the edit makes redundant is set aside so replay can continue. A genuine illegal action ends the legal prefix and labels later actions as reference only. Public fictional replay assets are directly accessible even though the browser waits for reveal to request them. The local GRID blind loader stops at the verified end of the previous game.
- **Series ledger.** Both teams’ player pools show open and locked comfort options, prior-game denominators, recent dates and patches, and the source of each lock. The ledger shows repeat and first-phase ban pressure, candidate ban impact, and the familiarity both sides lose when a pick locks a champion for later games. The original and edited views use the same evidence rules. Prior usage measures observed familiarity. Recorded replay describes that sequence.
- **Later local product work.** The current product brief and release notes document upcoming best-of-three and best-of-five entry, an explicit history cutoff, partial draft entry with preserved slot numbers, saved coach-assigned roles, and role and patch filters. A target-game ban shortlist shows both teams’ comfort losses and conflicts with compared plans. The one-page prep sheet includes the scenario, shortlist, history scope, counts, plan status, and one draft-response note. Local Game 3+ scouting compares the opponent with a league cohort and exposes included and excluded game evidence.

## Case studies and validation

- **Case A — Gen.G vs HLE.** Swapping Kiin’s Game 1 slot 20 Sion for Gwen locks Gwen and breaks his recorded Game 2 slot 17 pick. The supplied response moved from Jayce under the fixed Game 2 board to Sion under blind pre-draft assumptions. Because the question’s framing changed, that switch alone cannot isolate the effect of the CLI evidence.
- **Case B — T1 vs Gen.G.** Swapping Kiin’s Game 1 Sion for Jayce blocks Jayce + Wukong before Game 3. The supplied response moved from Ahri + Skarner to K’Sante + Wukong after seeing repair evidence and ban ownership. At reveal, Gen.G had picked K’Sante + Wukong, Sion + Wukong remained available, and T1 had banned Ambessa at slot 3. The response asked for opponent role-pool depletion, repeat first-phase bans, and patch recency. The respondent’s role, independence, and timing are unverified in this chat. See `local-data/validation/coach-test/README.md` and the case files.
- **Strength of evidence.** The early six-case study found zero changes to realized Game 3 drafts and two cases where an edit removed an option the record had left open. The earlier fallback proxy found zero changed decisions across three cases. Later local validation reports 24.8% held-out recall@10 for the comfort approach versus 26.1% for the league baseline across 82 games. Across eight frozen cases and 666 legal edits, a uniform draw within each case changed plan availability 7.9% of the time on average. The scripted spreadsheet and browser rehearsal reached the same Game 4 answer. Human timing and any coaching impact remain unverified.

## UI decisions and regression history

The user repeatedly rejected the generic visual treatment and called out motion defects with screenshots and recordings. The accepted design direction came from Downloads folders `Workspace · blind result-html`, `Cover · repo social preview-html`, and `Workspace · recorded reveal-html`. A holiday thumbnail was shared by mistake and withdrawn. The adapted site uses charcoal and mint, coral for lockouts, amber for replay, and self-hosted Newsreader, Inter, and JetBrains Mono. The light and dark preference persists, with a short theme transition and reduced-motion support. Font notices are in `public/fonts/LICENSES.txt`.

The user reported side-to-side movement when picking or clearing a series, a flash when switching planning team or game, a stutter on repeated **Compare plans** clicks, and a champion dropdown that was too large, clipped “Search champions,” and could open but could not close from its arrow. Earlier browser measurement linked the horizontal shift to the space taken by a classic scrollbar. Preserve the stable scrollbar gutter, stable setup controls, delayed loading feedback with prompt error and retry controls, and the short editor entrance transition. Keep prior results in place during updates, skip repeat submissions with identical inputs, and keep the blind view visible while reveal loads. Preserve the champion picker’s keyboard and touch behavior, unclipped placeholder, and two-way arrow toggle.

An old Pages preview tab reported `Unexpected token '<'` after receiving HTML for a removed fictional JSON path. The newer loader requests JSON and gives a refresh message for that situation. The old three-game Invented Cup fixture was replaced with a deterministic fictional league and a five-game final.

## Verification and release state

| Evidence | What it establishes |
| --- | --- |
| Earlier live release verified in this chat | `master` was at `868937e` and `gh-pages` at `e1070f5`. Lint, both builds, and 80 tests passed. Chromium exercised the Game 4 flow on desktop and mobile. The working tree was clean after that release. [Source repository](https://github.com/r-utkarsh/cloud9) · [Public demo](https://utkarshrast0gi.me/cloud9/) |
| Later local source and package checks | The current `fresh-source-check.txt` and `release-decisions.md` record 85 CLI tests and four browser tests passing, alongside lint, type checks, both builds, and the structural release gate. The extracted portable demo passed three browser checks. The broader analysis checklist still lists 83 CLI tests from an earlier check. |
| Later release notes | GitHub About was updated and verified. Pages is documented as publishing from `gh-pages`. The later local UI and packages include role and patch filters, the ban shortlist, response note, revised prep sheet, and social metadata. The release notes say that update awaits publication. |

The previously verified public smoke path is **Load Game 4 example** → open the remaining pools, ban pressure, and earlier drafts → **Edit and compare plans** → **Compare plans** → **Reveal recorded draft**. The fixture is Harbor Owls vs Granite Foxes, with 30 locks from Games 1–3. The prefilled swap is K’Sante to Fiora at Game 1 slot 7. The reveal replayed 20 legal actions. Previously recorded verbatim UI text:

> 30 locked champions across 3 earlier drafts · Patch 16.23.

> Plan A is blocked. Plan B opens up.

> Fiora locked for both teams from Game 1, slot 7. The swap frees K'Sante.

> No repair is confirmed to survive the replay.

## Paths and entry points

| Area | Paths |
| --- | --- |
| Orientation | `local-data/CHAT_HANDOFF.md`, `docs/PRODUCT.md`, `README.md`, `.junie/plans/c9-hackathon-strategy-fearless-ledger.md` |
| Browser | `src/App.tsx`, `src/ChampionPicker.tsx`, `src/SeriesLedger.tsx`, `src/ComparisonViews.tsx`, `src/recorded-summary.ts`, `src/PrepSheet.tsx`, `src/manual-store.ts` |
| Analysis and data loading | `cli/fearless/rules.ts`, `history.ts`, `workspace-core.ts`, `workspace.ts`, `ledger.ts`, `manual-series.ts`, `scouting.ts`, `demo-league.ts`, `fictional-pages.ts`, `src/fictional-demo.ts`, `vite.config.ts` |
| Checks and publishing | `cli/browser-smoke.mjs`, `cli/release-gate.ts`, `.github/workflows/checks.yml`, `local-data/submission/fresh-source-check.txt`, `local-data/submission/release/` |
| Evidence and submission | `local-data/validation/`, `METHODOLOGY.md`, `TOOLING.md`, `AI_SHOWCASE.md`, `local-data/submission/` |

Junie’s interrupted run left ledger, history, fictional data, manual-series, and replay groundwork. The older handoff’s statements that upcoming entry, prep-sheet export, browser tests, and showcase docs were still missing describe that earlier stage.

The documented environment is Node.js 24 and PowerShell with `npm.cmd`. `package.json` defines `lint`, `typecheck:cli`, `test:cli`, `test:browser`, `build`, `build:pages`, and `demo`. `demo` serves fictional data on port 4174. The Pages build uses `/cloud9/` and `dist-pages`. The prior Pages preview used port 4177. Local GRID mode uses `STL_DATA_DIR`, and `local-data/example.json` can hold a private preset.

## Open decisions and context gaps

1. **Choose the publication path.** The owner has yet to choose how to publish the latest verified local release. The release notes describe a fictional artifact-only update on `gh-pages` and a source release with GitHub Actions. The Actions path requires workflow write access, switching the Pages source, and enabling `ENABLE_PAGES_DEPLOY`. A prior credential lacked workflow scope.
2. **Decide what to do about older Git history and GRID rights.** The local audit reports zero exact GRID series IDs in the current source and build, 34 exact-ID matches in reachable older history, and name matches that include ambiguous overlaps. The structural gate covers the fictional artifact. License clearance and any history rewrite or clean-history migration are separate owner decisions. The organizer request is prepared. Sending approval and a written response are pending.
3. **Finish external submission when authorized.** The revised fictional pitch is 2:29. The Devpost draft, YouTube copy, source ZIP without Git history, portable fictional demo ZIP, and checksums are in `local-data/submission/`. Upload and submission are still pending according to the release notes.
4. **Run human validation.** The timed protocol and workbook are ready. A coach participant and authorization to arrange the session are pending.
5. **Establish the current checkout before editing.** This chat preserves an earlier live verification and later local verification records. It does not establish the current branch tip, working-tree status, live artifact version, organizer response, or what occurred in other chats. The older desktop gap analysis and roadmap are historical references. A defensive review was requested, but the handoff contains no independent security sign-off.