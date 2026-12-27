# Cloud9 × JetBrains Hackathon 2026 — Gap Fill

**Crawl date/time:** 2026-12-15, Asia/Calcutta  
**Earlier file read:** `cloud9_devpost_full_reference.md` (51,832 bytes; 48 link records). This file does not modify it.  
**Purpose:** Fill gaps from the earlier crawl, with priority given to the GRID starter repository and GRID documentation.

## Status summary

- **P1 — GRID starter repository:** partially filled. The user subsequently cloned the dataset at `C:\Users\utkar\Documents\stl-hackathon-2026-grid-starter`. See `grid_schema_verified.md` for local inspection.
- **P2 — GRID API documentation:** failed. Direct renderer returned a JavaScript-only shell; no underlying schema was exposed through the available fallback.
- **P3 — 2026 Devpost pages:** partially filled. The submission specifics for all three categories were subsequently accessed and summarized in `cloud9_rulings_and_2025.md`. Forum rulings remain unverified.
- **P4 — 2025 hackathon:** partially filled. The gallery and seven winner project pages were subsequently accessed. Winner names and prizes are in `cloud9_rulings_and_2025.md`.
- **P5 — JetBrains docs:** partially filled. Air, IntelliJ Air/agent documentation, and IDE overview were opened; Junie docs returned no readable lines.
- **P6 — Riot policies:** partially filled. General policy was opened; relevant visible policy text and links are recorded. Game-specific policy pages were not fully expanded.
- **P7 — Build recording:** partially filled. Video title was exposed; transcript, chapters, and description were not obtainable.
- **P8 — Terms/privacy/Discord:** failed or unresolved. No login, account creation, server join, or paywall bypass was attempted.

## Table of contents

- [P1 — GRID starter repository](#p1--grid-starter-repository)
- [P2 — GRID API documentation](#p2--grid-api-documentation)
- [P3 — 2026 Devpost pages](#p3--2026-devpost-pages)
- [P4 — 2025 hackathon](#p4--2025-hackathon)
- [P5 — JetBrains tool documentation](#p5--jetbrains-tool-documentation)
- [P6 — Riot Games policies](#p6--riot-games-policies)
- [P7 — Build session recording](#p7--build-session-recording)
- [P8 — Low-priority links](#p8--low-priority-links)
- [Appendix 1 — Coverage](#appendix-1--coverage)
- [Appendix 2 — New facts](#appendix-2--new-facts-that-change-or-add-to-the-first-file)

## P1 — GRID starter repository

### P1.0 Repository

> **Source URL:** https://github.com/cloud9esports/stl-hackathon-2026-grid-starter  
> **Found on:** Earlier file B.1.6  
> **Method used:** raw GitHub URLs / web renderer  
> **Status:** partially read  
> **Notes:** The original clone attempt failed due to DNS. The user subsequently cloned the repository successfully at `C:\Users\utkar\Documents\stl-hackathon-2026-grid-starter`.

### README — verbatim extracts and repository facts

The raw README begins:

> # Sky's The Limit 2026: Cloud9 x JetBrains Hackathon — GRID Data Starter
>
> This repository contains the official match data for the **Sky's The Limit 2026 – Cloud9 x JetBrains Hackathon**. It holds professional **VALORANT** and **League of Legends** matches recorded event by event by [GRID](https://grid.gg), the official esports data platform. For VALORANT there is also a supplement that gives each ability cast's precise position and aim.
>
> Every match (a GRID *series*, such as a best-of-3) is a single compressed [JSON Lines](https://jsonlines.org) file. Pick a match, stream its events, and build something.
>
> **License:** the data is proprietary and licensed **only for building your hackathon project, during the hackathon**. No redistribution and no commercial use. See [LICENSE](LICENSE.md) and [License in plain words](#license-in-plain-words).
>
> **Never commit these data files to your own project repository.** Pushing them is redistribution, even by accident.

The README contents list is:

- What's inside
- Quick start
- Keep the data out of your project repo
- Opening `.zst` files
- Repository layout
- Metadata: teams, players, tournaments
- The GRID event format
- VALORANT ability supplement
- Recipes
- Data caveats
- For AI agents → AGENTS.md
- License in plain words
- Coverage by event

#### What's inside

| Folder | Game | What | Files |
|---|---|---|---:|
| `val/` | VALORANT | GRID series event feeds | 857 |
| `lol/` | League of Legends | GRID series event feeds | 745 |
| `val-ability-supplements/` | VALORANT | Ability-cast position/aim supplement | 856 |
| `meta/` | both | Team, player, tournament, character, game and roster tables (CSV) | 6 |

The data covers 2025 and 2026 seasons. VALORANT coverage includes VCT Americas, VALORANT Masters, and VCT Game Changers across North America, Brazil, LATAM, EMEA, Japan, Korea, Pacific, SEA and Oceania, plus the Game Changers Championship. League of Legends coverage includes LCK, LEC, LTA North/South and LCS. `series.csv` in each game folder lists every match with event, stage, date and teams. Cloud9 teams appear as **Cloud9**, **Cloud9 GC**, and **Cloud9 Kia**.

#### Quick start

The README states the full repository is about 1.4 GB and no file is over 3 MB. It provides a full clone command and a sparse checkout:

```bash
git clone https://github.com/cloud9esports/stl-hackathon-2026-grid-starter.git
git clone --filter=blob:none --sparse https://github.com/cloud9esports/stl-hackathon-2026-grid-starter.git
cd stl-hackathon-2026-grid-starter
git sparse-checkout set val val-ability-supplements   # or: lol
```

It directs users to `val/series.csv` or `lol/series.csv`. The example CSV columns are `series_id,event,stage,scheduled_start,teams,file,ability_supplement`; the example row is:

```csv
2748743,VCT Americas - Kickoff 2025,Knockouts,2025-01-16T22:00:00Z,Evil Geniuses (1) vs LOUD,val/events_2748743_grid.jsonl.zst,val-ability-supplements/2748743.jsonl.zst
```

Python 3.14+ can stream using `from compression import zstd`; Python 3.13 or older should install `zstandard` and use `zstandard.open`.

#### Repository layout

```text
.
├── README.md
├── AGENTS.md
├── LICENSE.md
├── val/
│   ├── series.csv
│   └── events_{seriesId}_grid.jsonl.zst
├── lol/
│   ├── series.csv
│   └── events_{seriesId}_grid.jsonl.zst
├── val-ability-supplements/
│   ├── README.md
│   └── {seriesId}.jsonl.zst
└── meta/
    ├── tournaments.csv
    ├── teams.csv
    ├── players.csv
    ├── characters.csv
    ├── games.csv
    └── rosters.csv
```

#### Metadata schemas

All `meta/` tables have a `title` column (`val` or `lol`). IDs are unique only within a title, so joins use `(title, id)`.

| File | One row per | Key columns and meaning |
|---|---|---|
| `tournaments.csv` | GRID tournament stage | `tournament_id`, `tournament_name`, `event`, `event_tournament_id`, `stage`, `series_count`, `first_scheduled`, `last_scheduled` |
| `teams.csv` | team | `team_id`, `name`, `other_names`, `series_count`, `events`, `first_seen`, `last_seen` |
| `players.csv` | player | `player_id`, `name`, `other_names`, `latest_team_id`, `latest_team_name`, `team_ids`, `series_count`, `first_seen`, `last_seen` |
| `characters.csv` | VALORANT agent / LoL champion | `character_id`, `name`, `games_played` |
| `games.csv` | game/map | `series_id`, `game_id`, `game_number`, `map`, `patch`, `started_at`, `finished`, `winner_team_id`, team 1/2 ID/name/side/score, `session`, `session_valid` |
| `rosters.csv` | player in a game | `series_id`, `game_id`, `game_number`, `team_id`, `team_name`, `side`, `player_id`, `player_name`, `character_id`, `character_name`, `participation_status`, `session` |

`session` and `session_valid` are the final columns. `session` is normally 1, except in three files with two feed sessions. `session_valid` is GRID's validity flag. Player names are in-game nicknames; the tables deliberately contain no real names or account identifiers.

#### GRID event format

Each feed file is one series, normally one feed session from `grid-started-feed` to `grid-ended-feed`. Each line is a JSON envelope ordered by `sequenceNumber`:

```jsonc
{
  "id": "envelope-id",
  "correlationId": "correlation-id",
  "occurredAt": "2025-02-09T20:19:00.969Z",
  "seriesId": "2767056",
  "sequenceNumber": 400,
  "events": [
    {
      "id": "event-id",
      "type": "player-killed-player",
      "actor": { "type": "player", "id": "id", "state": {}, "stateDelta": {} },
      "action": "killed",
      "target": { "type": "player", "id": "id", "state": {}, "stateDelta": {} },
      "seriesState": {},
      "seriesStateDelta": {},
      "includesFullState": false
    }
  ]
}
```

Event types read as `{actor}-{action}-{target}`. A `!` before the action reverses an earlier event. Full state is present only when `includesFullState` is true; otherwise state is partial and must be merged by ID. IDs are strings. Positions are `{x,y}` in game units: centimetres in VALORANT and Summoner's Rift units in League of Legends. League picks and bans are `team-picked-character` and `team-banned-character` events and also occur in `draftActions`.

Common VALORANT event types include `player-used-ability`, `player-damaged-player`, `player-killed-player`, round start/end events, bomb plant/defuse/explode events, item pickup/drop, and series/game results. Common League events include item purchases, abilities, kills, respawns, multikills, tower/fortifier/base destruction, drakes, Baron, Void Grubs, Rift Herald, picks, bans, and series/game results.

#### VALORANT ability supplement schema

The supplement has one zstd-compressed JSON Lines file per series. Lines are sorted by `occurred_at`. It joins to the GRID feed through `grid_event_id`, which is the matching `events[].id` of a `player-used-ability` event.

| Field | Type | Meaning |
|---|---|---|
| `series_id` | string | GRID series ID |
| `game_id` | string | GRID game ID |
| `grid_event_id` | string or null | GRID ability event ID |
| `in_grid` | bool | Whether GRID reports this cast |
| `occurred_at` | string | UTC timestamp with millisecond precision |
| `player_id` | string | GRID player ID |
| `ability` | string or null | GRID ability ID, e.g. `toxic-screen` |
| `slot` | string | Documentation lists `ABILITY_1`, `ABILITY_2`, `GRENADE`, and `ULTIMATE`. The three-series local sample also contains `PASSIVE` (344 casts). Do not assume this is an exhaustive enumeration. |
| `charges_consumed` | int | Number of charges used |
| `frame_before` | frame or null | Closest movement sample at or before cast |
| `frame_after` | frame or null | Closest movement sample after cast |
| `interpolated` | object or null | Caster state interpolated to cast moment |
| `quality` | string | Quality classification |

Frame objects contain `offset_ms`, `position` (`x,y,z`), `view` (`x,y,z`), and `velocity` (`x,y,z`). The README says movement samples are about every 200 ms (5 Hz), with some series at 1 Hz. `interpolated` contains `weight`, `position`, `view`, and `velocity`; position is linearly interpolated and view is renormalized.

Quality values are `ok`, `gap_exceeded`, `missing_after`, `missing_before`, and `missing_both`. The supplement README states that landing locations are not provided, GRID's own ability-event position may lag by several metres, and some maps are omitted when they cannot be matched to a GRID game.

#### Recipes

The README includes recipes for streaming any file, counting event types, reading final game results from the last full state, listing kills with killer/victim/time, finding every Cloud9 match in `series.csv`, and joining ability casts to GRID events. The central streaming function is:

```python
import json
from compression import zstd

def read_jsonl_zst(path):
    with zstd.open(path, "rt", encoding="utf-8") as f:
        for line in f:
            yield json.loads(line)
```

#### Data caveats and availability observations

**Verbatim repository caveats:** not every scheduled match is present; some VALORANT maps were restarted or abandoned; a small number of series have feed gaps; VCT Americas 2025 positions are sampled once per second; team names can change and are not unique; series `2855902` is invalidated; three files contain two sessions; 58 series end with `valid: false`; and times are UTC.

**Observations (agent analysis):**

- **VALORANT/Game Changers available:** series and map indexes; teams, players, agents, rosters; rounds; kills/damage; abilities; bomb plant/defuse/explode; economy/inventory fields in full states; positions; items; ultimate-orb events; and a separate ability-cast spatial supplement for most covered maps.
- **League of Legends available:** series and game indexes; teams, players, champions, rosters; picks/bans and draft actions; kills, respawns, multikills; item purchases; abilities; towers, fortifiers, bases; drakes, Baron, Void Grubs, Rift Herald; game/series results; and player/team state fields in full states.
- **Not available or qualified:** no guaranteed feed for every scheduled match; no ability landing locations; low-rate movement for specified VCT Americas series; missing/restarted/invalid sessions; no real names or account identifiers; no direct guarantee that every event type appears in every feed; and data cannot be redistributed, commercialized, or used after the hackathon.

### P1.1 AGENTS.md

> **Source URL:** https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/AGENTS.md  
> **Found on:** P1.0 repository link  
> **Method used:** raw file  
> **Status:** read fully  
> **Notes:** 21-line agent guidance file.

The file instructs AI coding agents never to commit repository data, to keep the data repository outside the project directory, use `STL_DATA_DIR`, add the recommended `.gitignore` entries, write derived data to an ignored directory, and inspect staged files before committing. It defines compressed UTF-8 JSON Lines format, envelope keys, event keys, the event-type invariant, index-first usage, streaming rather than loading data into memory, partial/full state handling, final-result handling, supplement joins, and license constraints. It explicitly says not to upload, publish, mirror, or use the data in model-training pipelines that outlive the hackathon.

### P1.2 LICENSE.md

> **Source URL:** https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/LICENSE.md  
> **Found on:** P1.0 repository layout  
> **Method used:** raw file  
> **Status:** partially read  
> **Notes:** The raw page exposed the license through Section 7; remaining sections were not returned in the available capture.

The license says the GRID series event files are copyright GRID eSports GmbH and Riot Games, Inc.; everything else, including supplements, indexes, metadata and documentation, is copyright 2026 Cloud9 Esports, Inc. The repository is proprietary, not open source, and not under an open-data license. The grant is limited, personal, revocable, non-exclusive, non-transferable and non-sublicensable, during the hackathon period, solely to build, test, demonstrate, submit and have judged a project.

Prohibited uses include redistribution; commercial use including betting, paid analytics, consulting or advertising; use after the hackathon or for another project; training, fine-tuning or evaluating an outside machine-learning model; combining data to identify or profile people; removing notices; and sublicensing or transferring rights. Permitted sharing covers teammates bound by the terms, judges/organizers for demos and small excerpts, and AI tools only when used for the project with training/retention opt-out enabled where offered. The license ends automatically at the end of the hackathon, and copies may not be used afterward unless Cloud9 gives written permission.

### P1.3 File tree and schema limitation

The repository tree and README establish 857 VALORANT feed files, 745 League feed files, 856 ability supplements, and six metadata tables. The dataset was subsequently cloned outside this research folder, and selected feeds were streamed locally. Exact record counts for every compressed file remain unverified. No raw data files were copied into this research folder.

## P2 — GRID API documentation

### P2.0 Documentation application

> **Source URL:** https://docs.grid.gg/public/documentation  
> **Found on:** Earlier file B.0 → GRID API Documentation  
> **Method used:** direct renderer; fallback inspection  
> **Status:** failed  
> **Notes:** The app returned exactly: “You need to enable JavaScript to run this app.” A Playwright/Chromium session and underlying network capture were not available in this environment; Wayback content was not found during this crawl.

No authentication, endpoint, GraphQL, schema, pagination, rate-limit, error, or changelog text is asserted here because it was not readable.

## P3 — 2026 Devpost pages

### P3.0 Submission Specifics

> **Source URL:** https://cloud9.devpost.com/details/submission-specifics  
> **Found on:** Earlier file B.1.8  
> **Method used:** rendered web page  
> **Status:** partially read  
> **Notes:** Page exposes jump links for Official Rules, Global Requirements, Category 1, Category 2, Category 3, and Bonus Prize.

Visible verbatim requirements include:

> JetBrains tools: Your project must be built using at least one JetBrains tool: a JetBrains IDE (such as IntelliJ IDEA, PyCharm, WebStorm, Rider or DataGrip), JetBrains Air (standalone app, IDE plugin, web or CLI) or AI Coding Agent Junie.

The visible continuation says more than one JetBrains tool may be used, other editors may be used alongside them, and Rider is highly recommended for Category 3 game development. The remaining category and bonus sections were not expanded in the available capture; the earlier file’s rules page contains the corresponding submission requirements.

### P3.1 Project gallery, judges, updates, discussions, FAQ

> **Source URLs:** https://cloud9.devpost.com/project-gallery and other `cloud9.devpost.com` tabs/pages  
> **Found on:** P3 request  
> **Method used:** URL attempt / renderer fallback  
> **Status:** failed  
> **Notes:** No readable gallery, judge list, update archive, discussion/forum threads, FAQ, or schedule pages were exposed. No competitor, judge, announcement, author, or Q&A facts are invented.

## P4 — 2025 hackathon

### P4.0 Previous hackathon site

> **Source URL:** https://cloud9-25.devpost.com/  
> **Found on:** Earlier file B.0 → Previous Hackathon Inspiration  
> **Method used:** renderer attempt  
> **Status:** failed  
> **Notes:** The home page was inaccessible in the earlier crawl. The gallery and seven winning project pages were subsequently accessible. Winner names and prizes are recorded in `cloud9_rulings_and_2025.md`; full project descriptions and a complete 2025 crawl remain unfilled.

## P5 — JetBrains tool documentation

### P5.0 JetBrains Air

> **Source URL:** https://www.jetbrains.com/air/  
> **Found on:** Earlier file B.0 → JetBrains Air  
> **Method used:** rendered web page  
> **Status:** partially read  
> **Notes:** Product page rendered; linked documentation and account-specific areas were not crawled.

The visible page describes Air as “one system for building software with agents.” It lists Claude Agent, Codex, Junie, Copilot and OpenCode, with support for agents connectable via ACP. Visible features include IDE, web, CLI and mobile workspaces; parallel project sessions; connecting compatible agents; reviewing diffs; using existing provider subscriptions or API keys; team projects; automations for code review, release notes and fixes; dedicated cloud environments; access controls; and centralized MCP-server setup. Quotas, pricing and the hackathon’s free codes were not exposed on the captured public page.

### P5.1 IntelliJ IDEA agent/Air documentation

> **Source URL:** https://www.jetbrains.com/help/idea/air-in-jetbrains-ides.html  
> **Found on:** Earlier file B.0 → Air Quickstart Guide  
> **Method used:** rendered page; redirected URL  
> **Status:** partially read  
> **Notes:** Redirected to https://www.jetbrains.com/help/idea/agents-in-ide.html.

The page says the Air plugin is bundled and enabled by default. If unavailable: press `Ctrl+Alt+S`, select Plugins, find Air and click Enable. IntelliJ IDEA integrates coding agents into the workspace using its parsed, indexed and inferred code model; inspections and static analysis provide deterministic checks; an IntelliJ IDEA MCP server exposes code intelligence; and diff/rollback tools plus Local History support validation and restoration. The Agent workspace manages multiple agent sessions locally, in the cloud, or in a temporary worktree.

### P5.2 JetBrains IDE overview

> **Source URL:** https://www.jetbrains.com/ides/  
> **Found on:** Earlier file B.0 → Explore JetBrains IDEs  
> **Method used:** rendered web page  
> **Status:** partially read  
> **Notes:** Short category-relevant capture; full product catalog intentionally not crawled.

The page describes IDEs as environments where users can prompt an agent or write code themselves. It highlights Air integration, multiple agents, session tracking, diffs, debugging, testing, profiling and databases. Visible products include IntelliJ IDEA for Java/Kotlin, WebStorm for JavaScript/TypeScript, PyCharm for Python/data work, and Rider for .NET/game development.

### P5.3 Junie documentation

> **Source URL:** https://junie.jetbrains.com/docs/  
> **Found on:** Earlier file B.0 → Junie Documentation  
> **Method used:** direct renderer  
> **Status:** failed  
> **Notes:** No readable lines were returned. Getting-started, installation, guidelines, MCP, commands, pricing and quotas were not asserted.

## P6 — Riot Games policies

### P6.0 General policy

> **Source URL:** https://developer.riotgames.com/policies/general  
> **Found on:** Earlier file A.0 → Third Party Integrations  
> **Method used:** rendered web page  
> **Status:** partially read  
> **Notes:** Page stated “LAST UPDATED: MAY 29, 2025.” Relevant visible policy text is recorded; linked Terms, legal, game-specific, registration, monetization, integrity, tournament and safety pages were not fully crawled.

Visible relevant text states that developers using the Riot Games API and Developer Tools must know the Terms of Use and Legal Jibber Jabber. General policies apply to products in Riot’s third-party ecosystem, can change over time, and must be kept current. Visible Core Policies include:

- Products cannot violate laws.
- Do not create or develop games utilizing Riot’s intellectual property.
- No cryptocurrencies and no blockchain.
- Products cannot closely resemble Riot games or products in style or function.
- Use approved assets such as Data Dragon, the Press Kit, TFT Assets and LOR Assets.
- Display the Riot legal boilerplate in a readily visible location.
- Products must be registered in and audited by Riot Games through the Developer Portal.
- New features or changes must be audited through the product page.
- Products should use supported Riot services for data ingestion.

The visible page links to Terms of Use, Legal Jibber Jabber, Data Dragon, Press Kit, TFT Assets, LOR Assets, League Client documentation, product registration, game-specific policies, developer safety, support and login.

### P6.1 Game-specific and esports-data policies

> **Source URLs:** Riot VALORANT/League policies and related Legal Jibber Jabber pages  
> **Method used:** not fully reachable from captured page  
> **Status:** failed  
> **Notes:** The accessible General Policy page exposed links but the linked policy bodies were not expanded. No verbatim text is supplied for pages not read.

## P7 — Build session recording

### P7.0 YouTube recording

> **Source URL:** https://www.youtube.com/watch?v=Mc59Ek-ZycE  
> **Found on:** Earlier file B.0 → Need Help  
> **Method used:** rendered YouTube page  
> **Status:** partially read  
> **Notes:** Visible title: “JetBrains Air Tutorial: Run AI Coding Agents Inside Your JetBrains IDE”. The page exposed only the YouTube shell; transcript, captions, description, chapters, channel and date were not obtainable. `yt-dlp` was not run because network/DNS access from the terminal was unavailable.

## P8 — Low-priority links

### P8.0 Devpost Terms and Privacy

> **Source URLs:** https://info.devpost.com/terms; https://info.devpost.com/privacy  
> **Method used:** earlier renderer result and fallback record  
> **Status:** failed  
> **Notes:** The earlier file recorded both as failed. No login or paywall bypass was attempted; no readable page body was obtained.

### P8.1 Cloud9 Discord

> **Source URL:** https://discord.gg/invite/cloud9  
> **Method used:** URL record only  
> **Status:** failed  
> **Notes:** Resolution could not be observed without opening/joining the Discord flow. No join or login was attempted.

## Appendix 1 — Coverage

| # | URL | Priority | Method | Status | Reason if not fully read |
|---:|---|---|---|---|---|
| 1 | https://github.com/cloud9esports/stl-hackathon-2026-grid-starter | P1 | git clone, raw files, local inspection | partially read | Initial clone failed; user subsequently cloned successfully. Six series were inspected locally. |
| 2 | https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/README.md | P1 | raw file | partially read | README captured through renderer; exact full local copy not created |
| 3 | https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/AGENTS.md | P1 | raw file | read fully | — |
| 4 | https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/LICENSE.md | P1 | raw file | partially read | Capture ended during license section 7 |
| 5 | https://raw.githubusercontent.com/cloud9esports/stl-hackathon-2026-grid-starter/main/val-ability-supplements/README.md | P1 | raw file | partially read | Main schema and caveats captured; final lines not returned |
| 6 | https://docs.grid.gg/public/documentation | P2 | renderer/fallback | failed | JavaScript-only shell; no schema source exposed |
| 7 | https://cloud9.devpost.com/details/submission-specifics | P3 | rendered page | partially read | Global Requirements visible; remaining sections not expanded |
| 8 | https://cloud9.devpost.com/project-gallery | P3 | URL/renderer attempt | failed | No readable gallery |
| 9 | https://cloud9-25.devpost.com/ | P4 | renderer/fallback | failed | External page inaccessible |
| 10 | https://www.jetbrains.com/air/ | P5 | rendered page | partially read | Product page captured; docs/quotas not expanded |
| 11 | https://www.jetbrains.com/help/idea/air-in-jetbrains-ides.html | P5 | rendered page | partially read | Redirected to Agents in IntelliJ IDEA |
| 12 | https://www.jetbrains.com/ides/ | P5 | rendered page | partially read | Category-relevant overview only |
| 13 | https://junie.jetbrains.com/docs/ | P5 | renderer | failed | No readable lines |
| 14 | https://developer.riotgames.com/policies/general | P6 | rendered page | partially read | Relevant general policy visible; linked policies not expanded |
| 15 | https://www.youtube.com/watch?v=Mc59Ek-ZycE | P7 | renderer | partially read | Title visible; transcript/description/chapters unavailable |
| 16 | https://info.devpost.com/terms | P8 | renderer/fallback | failed | No readable body |
| 17 | https://info.devpost.com/privacy | P8 | renderer/fallback | failed | No readable body |
| 18 | https://discord.gg/invite/cloud9 | P8 | URL record | failed | Resolution would enter Discord flow; not joined |

## Appendix 2 — New facts that change or add to the first file

- The GRID repository contains **857 VALORANT series, 745 League series, 856 VALORANT ability supplements, and six metadata CSV tables**. Source: [P1.0](#p10-repository).
- Every match is a single compressed JSON Lines file; the repository is about **1.4 GB**, with no file over 3 MB. Source: [P1.0](#p10-repository).
- The data is proprietary, limited to the hackathon period, cannot be redistributed or used commercially, and must not be committed to a project repository. Source: [P1.0](#p10-repository) and [P1.2](#p12-license.md).
- The GRID event model uses envelope keys `id`, `correlationId`, `occurredAt`, `seriesId`, `sequenceNumber`, and `events[]`; event keys include `id`, `type`, `actor`, `action`, `target`, `seriesState`, `seriesStateDelta`, and `includesFullState`. Source: [P1.0](#p10-repository).
- The VALORANT supplement adds `grid_event_id`, `in_grid`, cast timing, ability slot, charges, before/after movement frames, interpolation, and quality flags. It does not provide ability landing locations. Source: [P1.0](#p10-repository).
- The data has known gaps: missing scheduled matches, restarted maps, invalid sessions, low-rate movement in specified VCT Americas 2025 series, and 58 series with `valid: false`. Source: [P1.0](#p10-repository).
- Riot’s visible General Policy says products cannot use Riot IP to create games, cannot use cryptocurrency/blockchain, cannot closely resemble Riot games, and must use approved assets and display legal boilerplate. Source: [P6.0](#p60-general-policy).
- Submission Specifics visibly confirms the requirement to use at least one JetBrains tool and says Rider is highly recommended for Category 3. Source: [P3.0](#p30-submission-specifics).

