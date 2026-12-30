# How Fearless Draft Lab checks a draft

## Rebuilding each game

I start with the game boundaries and the order of actions in the GRID feed. When the feed reverses an action, I remove the event it points to. Team IDs tell me which side made the pick or ban. A pick from a completed game locks that champion for both teams. If I can’t resolve an earlier draft, I stop preparation for later games.

Sometimes a finished game has all ten picks, verified against the roster, but the feed leaves out bans. If the order is still unique, I keep the pick lockouts and check the matching game-start snapshot and any verified local reference for the bans. I label recovered actions, confirmed empty slots, and bans I couldn’t verify. If the sources disagree about when a ban happened, I leave it out of the phase counts. That gap can also leave a swap or replay outcome undetermined.

I check map sides against match metadata separately. Under First Selection, adopted in pro play in 2026, the priority team can choose map side or first pick, so blue can pick second. In recorded games I use the actual order of actions and withhold side-dependent conclusions if the feed and metadata disagree. Before reveal, I show the target game’s map side from metadata. In upcoming mode, you choose who picks first and the app checks your entries in standard draft order. A partial draft locks the picks you entered.

The local blind loader reads through the verified end of the previous game. The fictional Pages build loads a separate pre-draft file and fetches the recorded Game 4 file when you ask to reveal it.

## What the numbers in the ledger mean

- **Player pools.** I count distinct finished, session-valid games before the series starts or before the upcoming history cutoff at midnight UTC. I skip inactive roster rows and rows without a champion. Two prior games on a champion is the default comfort threshold. A patch filter changes both the count and the denominator. A role filter changes which rows you see. The earlier picks in your scenario still decide lockouts.
- **Ban pressure.** The count shows how often the opponent banned each champion in earlier games. Slots 1–6 are first phase, including for partial drafts. I rank candidates by the share of prior usage they remove, then by how many players they affect, then by name. The shortlist reports how many open player–champion options it removes from each team. A champion already locked by a pick contributes zero.
- **Pick cost and denial.** I add the individual player shares for each team. If one player used a champion in 8 of 40 games and another used it in 2 of 20, the combined score is 30 percentage points. Scores at 15% or higher get a high-use label. I rank by the higher of the two teams’ scores, then by name, using exact fractions for ties. Picks lock the champion for both teams in later games. Bans only apply to the current game. The number of later games comes from the recorded or chosen format, or allows for up to five when the format is unknown.
- **Comparing plans.** I check each assignment against the original or edited earlier locks. If the proposed swap makes an earlier draft illegal, I show the first conflict. The target-game shortlist flags open plans that would lose a champion if those bans go through first. Suggested replacements come from the assigned player’s full pre-series history and show earlier-ban evidence when available.

## How I check the results

The importer writes `local-data/drafts.json` and keeps incomplete and invalid rows with their diagnostics. The Game 3+ view uses finished games with a resolved 20-slot draft, verified sides, and a legal hard-Fearless sequence up through that game. Those criteria define which matches enter the analysis. Tournament rules are a separate source of evidence.

The scouting panel compares Games 1–2 with Game 3 onward inside the same competition family, using series older than the one you’re preparing for. Both the opponent and league baselines follow the same rules. The league sample counts team games because it includes both sides. A comfort pick had at least two prior uses by that player before the historical series. One use and unknown history have their own rows. The first phase includes picks through slot 12. Phase rates use the picks in that phase. If an opponent group has fewer than five games, I show the count and leave out the rate.

For the held-out comparison, I take roughly the latest 20% of eligible Game 3+ games by series start, keeping tied cutoffs and whole series together. Training uses games strictly before that cutoff. For each held-out team, the comfort list ranks the previous game’s players by their prior champion shares. The league list ranks training pick counts from the same competition family. Both lists remove champions either team picked earlier in the series. Recall@10 is the fraction of recorded picks in each list, including teams with thin history. To reproduce the report, ingest your local dataset and run `npm run validate:recall`.

For the random-edit check, I keep the plans fixed and give equal weight to every legal pick and replacement pair where the same player used the replacement at least twice before the series. I check every eligible pair and give each case the same weight in the reported average. The matched comparison keeps the original target player fixed. I use the recorded draft to score outcomes after the edit choices are set.

The fictional Game 4 example checks that one legal swap can flip two plans and that the ledger carries the new locks. It also checks that the recorded draft loads on reveal. The CLI can compare the draft with a verified local reference by slot, action kind, champion, and map side. Our Leaguepedia helper reads the sides from scoreboard records because the pick-and-ban table lists teams in draft order.

A replay tests one recorded response. If an edit already locks a recorded ban target, I set the ban aside. A pick conflict ends the part I can evaluate, and the later actions remain visible for reference. The history counts show familiarity, the rules tell you availability, and the replay shows what happens under that recorded sequence. Win probability and coaching impact would each need their own evaluation.
