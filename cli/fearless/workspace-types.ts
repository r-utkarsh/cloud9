import type { BeforeDraftEvaluation, DenialEvidence, Plan, ResponseEvaluation } from './plans.ts';
import type { LockSource, PickEdit } from './rules.ts';
import type { DraftAction, MetaTeam } from './types.ts';

export interface SeriesOption {
  id: string;
  event: string;
  stage: string;
  date: string;
  sessions: { number: number; teams: MetaTeam[]; targets: number[] }[];
}

export interface Selection {
  seriesId: string;
  session: number;
  teamId: string;
  targetGame: number;
}

export interface DraftSetup {
  team: string;
  opponent: string;
  patch?: string;
  champions: string[];
  championCatalog: 'patch-list' | 'dataset-observed';
  players: string[];
  picks: { gameNumber: number; slot: number; champion: string; teamName: string; player?: string }[];
}

export interface CompareRequest extends Selection {
  edit: PickEdit;
  plans: Plan[];
}

type Reference = { matched: number; compared: number } | undefined;

export interface BlindComparison {
  edit: { originalChampion: string; locks: LockSource[]; freed: string[] };
  earlierActionsChecked: number;
  opponentFirstPick: boolean;
  reference: Reference;
  plans: { before: BeforeDraftEvaluation; originalAvailable: boolean; evidence: DenialEvidence[] }[];
  repairs: {
    planId: string;
    before: BeforeDraftEvaluation;
    evidence: DenialEvidence;
    player: string;
    freedByEdit: boolean;
    priorCount: number;
    priorGames: number;
  }[];
}

export interface RecordedComparison {
  actions: Pick<DraftAction, 'slot' | 'metaSide' | 'teamName' | 'kind' | 'champion' | 'player'>[];
  actionsChecked: number;
  firstConflictSlot: number | undefined;
  reference: Reference;
  plans: ResponseEvaluation[];
  repairs: ResponseEvaluation[];
}
