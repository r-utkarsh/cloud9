import type { CompareResult, RepairResult, ScenarioResult } from './analysis.ts';
import { topChampions, type PlayerHistory } from './history.ts';
import type { BeforeDraftEvaluation, DenialEvidence, ResponseEvaluation, ResponseFinding } from './plans.ts';
import type { ReferenceComparison } from './reference.ts';
import { championKey, type Conflict, type LockSource } from './rules.ts';
import type { DraftAction, GameDraft, Issue, MetaTeam, SeriesDrafts } from './types.ts';

export interface ReportContext {
  seriesId: string;
  event?: string;
  stage?: string;
  planTeam: MetaTeam;
  opponent: MetaTeam;
  targetGame: number;
  blind: boolean;
  referenceFile?: string;
  reference?: ReferenceComparison;
}

const RULE = '-'.repeat(78);
const heading = (n: number, title: string) => `\n${n}. ${title}\n${RULE}`;
const side = (a: DraftAction) => a.metaSide ?? a.feedSide ?? '?';

export function describeAction(a: DraftAction): string {
  const who = a.player ? ` (${a.player})` : '';
  const edited = a.edited ? ` [EDITED, was ${a.edited.originalChampion}]` : '';
  return `slot ${a.slot} ${a.teamName} ${side(a)} ${a.kind} ${a.champion}${who}${edited}`;
}

export function describeLock(l: LockSource): string {
  const who = l.player ? ` (${l.player})` : '';
  return `G${l.gameNumber} slot ${l.slot} ${l.teamName} pick${who}${l.edited ? ' [EDITED]' : ''}`;
}

export function describeConflict(c: Conflict): string {
  const why = c.reason === 'fearless-locked'
    ? `${c.action.champion} is locked by ${c.lockedBy ? describeLock(c.lockedBy) : 'an earlier pick'}`
    : `${c.action.champion} was already used at slot ${c.earlierAction?.slot} of this game`;
  return `G${c.gameNumber} ${describeAction(c.action)}: ${why}`;
}

function issueLines(issues: Issue[], indent = '    '): string[] {
  return issues.map((i) => `${indent}${i.severity === 'error' ? 'ERROR' : 'warn '} [${i.code}] ${i.message}`);
}

function gameValidationLine(g: GameDraft): string {
  const blue = g.teams.find((t) => t.side === 'blue')?.name ?? '?';
  const red = g.teams.find((t) => t.side === 'red')?.name ?? '?';
  const picks = g.actions.filter((a) => a.kind === 'pick').length;
  const sideOk = g.actions.every((a) => a.feedSide === a.metaSide);
  return `  G${g.gameNumber} ${g.startedAt?.slice(0, 10) ?? ''} patch ${g.patch ?? '?'}  blue=${blue}  red=${red}  ${g.status.toUpperCase()}  ` +
    `${g.actions.length} actions (${picks}P/${g.actions.length - picks}B), feed sides ${sideOk ? 'match' : 'DIFFER FROM'} metadata`;
}

export function formatDraft(g: GameDraft, indent = '    '): string[] {
  return g.actions.map((a) => `${indent}${String(a.slot).padStart(2)} ${side(a).padEnd(4)} ${a.kind.padEnd(4)} ${a.teamName.padEnd(18)} ${a.champion}${a.player ? ` (${a.player})` : ''}${a.edited ? `  [EDITED, was ${a.edited.originalChampion}]` : ''}`);
}

export function formatValidation(series: SeriesDrafts, ctx: Pick<ReportContext, 'targetGame' | 'blind' | 'referenceFile' | 'reference'>): string[] {
  const lines: string[] = [];
  const shown = series.games.filter((g) => !ctx.blind || g.gameNumber < ctx.targetGame);
  for (const g of shown) {
    lines.push(gameValidationLine(g));
    lines.push(...issueLines(g.issues));
  }
  if (ctx.blind) lines.push(`  (blind: Game ${ctx.targetGame}+ hidden)`);
  lines.push(`  Reversal events undone via revertedEventId: ${series.reversalsApplied}`);
  lines.push(...issueLines(series.issues, '  '));
  lines.push('  Game association: each draft is buffered until the next series-started-game, and its seriesStateDelta game id must equal that game and its metadata row.');
  if (ctx.reference) {
    const r = ctx.reference;
    lines.push(`  Independent record (${ctx.referenceFile}): ${r.matched}/${r.compared} actions match on side, kind and champion for G${r.gamesCompared.join(', G')}; blue side team matches ${r.blueTeamMatches}/${r.gamesCompared.length}.`);
    for (const d of r.discrepancies) lines.push(`    MISMATCH ${d}`);
  } else {
    lines.push('  Independent record: not compared (pass --reference <csv>) -> INCONCLUSIVE for external verification.');
  }
  return lines;
}

function availabilityCell(s: BeforeDraftEvaluation['slots'][number]): string {
  return s.available ? 'available' : `BLOCKED by ${s.lockedBy ? describeLock(s.lockedBy) : '?'}`;
}

function formatBeforeDraft(hist: BeforeDraftEvaluation[], edited: BeforeDraftEvaluation[] | undefined): string[] {
  const lines: string[] = [];
  hist.forEach((h, i) => {
    const e = edited?.[i];
    lines.push(`  Plan ${h.plan.id} - ${h.plan.label}`);
    h.slots.forEach((s, j) => {
      const prior = s.priorGames > 0 ? `${s.priorCount}/${s.priorGames} prior games` : 'no prior history found';
      lines.push(`    ${s.slot.player} (${s.slot.role}*) ${s.slot.champion}  [${prior}]`);
      lines.push(`      historical: ${availabilityCell(s)}`);
      if (e) lines.push(`      edited:     ${availabilityCell(e.slots[j])}`);
    });
    lines.push(`    => historical: ${h.available ? 'AVAILABLE' : 'BLOCKED'}${e ? `   edited: ${e.available ? 'AVAILABLE' : 'BLOCKED'}` : ''}`);
  });
  lines.push('  * role is coach-stated; GRID rosters have no role column, so role fit is unknown. Counts are player-champion games before this series, not patch-adjusted.');
  return lines;
}

function findingText(f: ResponseFinding): string {
  const c = f.slot.champion;
  switch (f.outcome) {
    case 'secured': return `${c}: picked by the plan team at ${describeAction(f.action!)}`;
    case 'picked-by-plan-team-other-player': return `${c}: picked by the plan team, but by another player (${describeAction(f.action!)})`;
    case 'denied-by-plan-team-ban': return `${c}: DENIED - the plan team itself banned it at ${describeAction(f.action!)}`;
    case 'denied-by-opponent-ban': return `${c}: DENIED - opponent ban at ${describeAction(f.action!)}`;
    case 'denied-by-opponent-pick': return `${c}: DENIED - opponent pick at ${describeAction(f.action!)}`;
    case 'untouched': return `${c}: not banned or picked by anyone in this response`;
    case 'undetermined': return f.referenceAction
      ? `${c}: UNDETERMINED - only touched after the first conflict (reference only: ${describeAction(f.referenceAction)})`
      : `${c}: UNDETERMINED - untouched in the legal slots before the first conflict; later slots are not a valid counterfactual`;
  }
}

const VERDICT: Record<ResponseEvaluation['verdict'], string> = {
  'blocked-before-draft': 'BLOCKED before the draft (see section 4)',
  denied: 'DENIED by an explicit action in this response',
  'not-denied': 'NOT DENIED by this response (availability only; not a win prediction)',
  undetermined: 'UNDETERMINED - the response is not a valid counterfactual past its first conflict',
};

function formatResponse(s: ScenarioResult, target: number): string[] {
  const lines: string[] = [];
  const r = s.responseReplay;
  if (!r) return lines;
  lines.push(`  [${s.name}] historical Game ${target} draft replayed under ${s.name} Game 1-${target - 1} lockouts: ${r.valid ? `LEGAL (${r.validActions.length} actions)` : 'INVALID'}`);
  if (r.conflict) {
    lines.push(`    first conflict: ${describeConflict(r.conflict)}`);
    lines.push(`    slots ${r.conflict.action.slot}-${r.conflict.action.slot + r.referenceActions.length - 1} are reference evidence only, not a valid counterfactual.`);
  }
  for (const e of s.response) {
    lines.push(`    Plan ${e.plan.id}: ${VERDICT[e.verdict]}`);
    for (const f of e.findings) lines.push(`      - ${findingText(f)}`);
  }
  return lines;
}

function formatDenialEvidence(planId: string, evidence: DenialEvidence[], ctx: ReportContext, targetSideOpponent?: string): string[] {
  const lines = [`  Plan ${planId}:`];
  for (const d of evidence) {
    const bans = d.earlierBans.length
      ? d.earlierBans.map((b) => `G${b.gameNumber} slot ${b.slot} by ${b.teamName}${b.byOpponent ? '' : ' (plan team)'}`).join('; ')
      : 'none';
    const usage = d.opponentPriorUsage.length ? d.opponentPriorUsage.map((u) => `${u.player} ${u.count}/${u.games}`).join(', ') : 'none';
    lines.push(`    ${d.champion}: earlier bans in this series: ${bans}; ${ctx.opponent.name} players' prior games: ${usage}`);
  }
  if (targetSideOpponent === 'blue') lines.push(`    ${ctx.opponent.name} is blue side in Game ${ctx.targetGame} (metadata), so it has first pick and can take one plan champion before the plan team picks.`);
  return lines;
}

function formatRepairs(repairs: RepairResult[], target: number): string[] {
  if (repairs.length === 0) return ['  No blocked plan in the edited scenario, or no prior-history candidates for the blocked slot.'];
  const lines: string[] = [];
  for (const r of repairs) {
    const c = r.candidate;
    lines.push(`  ${c.plan.slots.map((s) => s.champion).join(' + ')}  (replace ${c.replaces.player} ${c.replaces.champion} -> ${c.replacement.champion}; ${c.priorCount}/${c.priorGames} prior games${c.freedByEdit ? '; FREED by the edit' : ''})`);
    lines.push(`    before the Game ${target} draft: ${r.before.available ? 'AVAILABLE' : `BLOCKED (${r.before.slots.filter((s) => !s.available).map((s) => s.slot.champion).join(', ')})`}`);
    if (r.response) {
      lines.push(`    against stated response: ${VERDICT[r.response.verdict]}`);
      for (const f of r.response.findings) lines.push(`      - ${findingText(f)}`);
    }
  }
  lines.push('  Repair assumptions: the same player plays the replacement in the same coach-stated role; neither team bans it and the opponent does not pick it');
  lines.push('  before the plan team does in the target game; the rest of the edited earlier games stays as recorded. Prior counts show familiarity, not strength on this patch.');
  return lines;
}

export function formatCompare(series: SeriesDrafts, result: CompareResult, ctx: ReportContext): string {
  const out: string[] = [];
  const target = ctx.targetGame;
  out.push(`FEARLESS PLAN CHECK - series ${ctx.seriesId}${ctx.event ? ` (${ctx.event}${ctx.stage ? `, ${ctx.stage}` : ''})` : ''}, session ${series.session}`);
  out.push(`Plan team: ${ctx.planTeam.name} (id ${ctx.planTeam.id})   Opponent: ${ctx.opponent.name} (id ${ctx.opponent.id})   Target: Game ${target}`);
  out.push('Rules assumed: hard Fearless - picks in completed games lock the champion for both teams; ordinary bans apply only to their own game.');

  out.push(heading(1, 'Reconstruction and validation'));
  out.push(...formatValidation(series, ctx));
  if (result.prerequisiteIssues.length > 0) {
    out.push(`\nUNRESOLVED: Games 1-${target - 1} did not pass the prerequisite check, so no Game ${target} champion pool is produced.`);
    out.push(...issueLines(result.prerequisiteIssues, '  '));
    return out.join('\n');
  }

  out.push(heading(2, `Recorded Games 1-${target - 1} drafts`));
  for (const g of result.earlierGames) {
    out.push(`  Game ${g.gameNumber}`);
    out.push(...formatDraft(g));
  }

  out.push(heading(3, 'Edit and legality replay'));
  const hist = result.historical!;
  out.push(`  historical Games 1-${target - 1}: ${hist.replay.legal ? `LEGAL (${hist.replay.actionsChecked} actions checked), ${hist.replay.lockouts.size} champions locked` : `ILLEGAL - ${describeConflict(hist.replay.conflict!)}`}`);
  if (result.editError) out.push(`  EDIT REJECTED: ${result.editError}`);
  if (result.editInfo && result.edited) {
    const ei = result.editInfo;
    out.push(`  edit: Game ${ei.edit.gameNumber} slot ${ei.edit.slot}, ${ei.original.teamName} ${side(ei.original)} pick${ei.original.player ? ` (${ei.original.player})` : ''}: ${ei.original.champion} -> ${ei.edited.champion}`);
    const er = result.edited.replay;
    if (er.legal) {
      out.push(`  edited Games 1-${target - 1}: LEGAL (${er.actionsChecked} actions checked; no ban, duplicate or cross-game lockout conflict)`);
      out.push(`  lockout change: locked ${ei.locked.map((l) => l.champion).join(', ') || 'none'}; freed ${ei.freed.map((l) => l.champion).join(', ') || 'none'}`);
    } else {
      out.push(`  edited Games 1-${target - 1}: INVALID - first conflict ${describeConflict(er.conflict!)}`);
      out.push('  The edited scenario is not evaluated further. Recorded actions were not changed to repair it.');
    }
  } else if (!result.editError) {
    out.push('  no edit given (--edit G<n>:<slot>=<Champion>)');
  }

  out.push(heading(4, `Evaluation 1 - before the Game ${target} draft (Game 1-${target - 1} lockouts only)`));
  out.push(...formatBeforeDraft(hist.before, result.edited?.replay.legal ? result.edited.before : undefined));

  out.push(heading(5, `Evaluation 2 - against a stated Game ${target} response`));
  if (result.responseUnavailable) {
    out.push(`  Not evaluated: ${result.responseUnavailable}.`);
  } else {
    out.push(`  Stated response: the recorded Game ${target} draft, actions kept in recorded order.`);
    if (result.targetGame) {
      out.push(`  Game ${target} recorded draft:`);
      out.push(...formatDraft(result.targetGame));
    }
    out.push(...formatResponse(hist, target));
    if (result.edited?.replay.legal) out.push(...formatResponse(result.edited, target));
  }

  out.push(heading(6, 'Possible denial evidence (not actions that deny the plan)'));
  const targetDraft = series.games.find((g) => g.gameNumber === target);
  const opponentSide = targetDraft?.teams.find((t) => t.id === ctx.opponent.id)?.side;
  for (const [planId, evidence] of result.denialEvidence) out.push(...formatDenialEvidence(planId, evidence, ctx, opponentSide));

  if (result.edited?.replay.legal) {
    out.push(heading(7, 'Manual repair candidates in the edited scenario'));
    out.push(...formatRepairs(result.edited.repairs, target));
  }

  out.push(`\nAvailability is not a win prediction. "Not denied" means no recorded action removed the champion; it says nothing about whether the plan would win.`);
  return out.join('\n');
}

export function formatInspect(
  series: SeriesDrafts,
  ctx: ReportContext,
  lockouts: Map<string, LockSource> | undefined,
  histories: { team: MetaTeam; players: PlayerHistory[] }[],
): string {
  const out: string[] = [];
  out.push(`FEARLESS INSPECT - series ${ctx.seriesId}${ctx.event ? ` (${ctx.event}${ctx.stage ? `, ${ctx.stage}` : ''})` : ''}, session ${series.session}`);
  out.push(heading(1, 'Reconstruction and validation'));
  out.push(...formatValidation(series, ctx));
  out.push(heading(2, ctx.blind ? `Games 1-${ctx.targetGame - 1} drafts (blind)` : 'Drafts'));
  for (const g of series.games.filter((x) => !ctx.blind || x.gameNumber < ctx.targetGame)) {
    out.push(`  Game ${g.gameNumber}`);
    out.push(...formatDraft(g));
  }
  out.push(heading(3, `Champions locked before Game ${ctx.targetGame}`));
  if (!lockouts) out.push('  not computed: earlier games are unresolved or illegal');
  else out.push(`  ${[...lockouts.values()].map((l) => l.champion).sort().join(', ')}`);
  const target = series.games.find((g) => g.gameNumber === ctx.targetGame);
  if (target) out.push(`  Game ${ctx.targetGame} sides (metadata): ${target.teams.map((t) => `${t.name}=${t.side ?? '?'}`).join(', ')}`);
  out.push(heading(4, 'Prior player history (finished, valid games before this series; top 8)'));
  for (const { team, players } of histories) {
    out.push(`  ${team.name}`);
    for (const p of players) {
      const tops = topChampions(p, 8).map((c) => `${c.champion} ${c.count}${lockouts?.has(championKey(c.champion)) ? ' [locked]' : ''}`);
      out.push(`    ${p.player.padEnd(12)} ${String(p.games).padStart(3)} games: ${tops.join(', ')}`);
    }
  }
  return out.join('\n');
}
