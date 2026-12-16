import { SEED_CARDS, SEED_DESCRIPTION, SEED_TITLE } from './seed-data';
import {
  SFL_DESCRIPTION,
  SFL_SECTIONS,
  SFL_SET_ID,
  SFL_TITLE,
} from './sfl-data';
import type {
  ProgressState,
  SetProgress,
  SetSection,
  SetSummary,
  StudySet,
  Term,
  TermProgress,
} from './types';
import { uid } from './utils';

interface Database {
  sets: StudySet[];
  progress: ProgressState;
  /** Tracks built-in sets that have already been offered to this browser. */
  seedVersion?: number;
}

/**
 * The app is exported as static files, so there is no server to hold state.
 * Everything lives in the browser's localStorage; a fresh browser falls back
 * to the seed sets built from `lib/seed-data.ts` and `lib/sfl-data.ts`.
 */
const STORAGE_KEY = 'examify.db.v1';
const SEED_VERSION = 3;

export const SEED_SET_ID = 'exam-11-5-11-13';

function buildExamSeedSet(now: string): StudySet {
  const terms: Term[] = SEED_CARDS.map((card, index) => ({
    id: `t${index + 1}`,
    term: card.term,
    definition: card.definition,
    termImage: card.termImage ?? null,
    defImage: card.defImage ?? null,
  }));
  return {
    id: SEED_SET_ID,
    title: SEED_TITLE,
    description: SEED_DESCRIPTION,
    subject: 'Human Sexuality',
    createdAt: now,
    updatedAt: now,
    terms,
  };
}

function buildSflSeedSet(now: string): StudySet {
  const terms: Term[] = [];
  let termNumber = 1;
  const sections: SetSection[] = SFL_SECTIONS.map((section) => {
    const termIds = section.cards.map((card) => {
      const id = `sfl-t${termNumber++}`;
      terms.push({
        id,
        term: card.term,
        definition: card.definition,
        termImage: card.termImage ?? null,
        defImage: card.defImage ?? null,
      });
      return id;
    });
    return {
      id: section.id,
      name: section.name,
      termIds,
    };
  });
  return {
    id: SFL_SET_ID,
    title: SFL_TITLE,
    description: SFL_DESCRIPTION,
    subject: 'Human Sexuality',
    createdAt: now,
    updatedAt: now,
    terms,
    sections,
  };
}

function buildSeedDatabase(): Database {
  const now = new Date().toISOString();
  return {
    sets: [buildSflSeedSet(now), buildExamSeedSet(now)],
    progress: { sets: {}, totalAnswered: 0, totalCorrect: 0 },
    seedVersion: SEED_VERSION,
  };
}

let cache: Database | null = null;

function hasStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function persist(db: Database): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Storage disabled or full — keep working in memory for this session.
  }
}

function load(): Database {
  if (cache) return cache;
  if (hasStorage()) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Database;
        if (parsed && Array.isArray(parsed.sets) && parsed.progress) {
          /* Add or refresh the SFL final set without discarding other sets. */
          if (parsed.seedVersion !== SEED_VERSION) {
            const refreshed = buildSflSeedSet(new Date().toISOString());
            const existing = parsed.sets.find((set) => set.id === SFL_SET_ID);
            if (existing) {
              /* Keep progress for cards whose wording did not change. */
              const oldText = new Map(existing.terms.map((term) => [term.id, term.term]));
              const newId = new Map(refreshed.terms.map((term) => [term.term, term.id]));
              const progress = parsed.progress.sets[SFL_SET_ID];
              if (progress) {
                const remapped: Record<string, TermProgress> = {};
                for (const [id, value] of Object.entries(progress.terms)) {
                  const text = oldText.get(id);
                  const nextId = text ? newId.get(text) : undefined;
                  if (nextId) remapped[nextId] = value;
                }
                progress.terms = remapped;
              }
              parsed.sets = parsed.sets.map((set) => (set.id === SFL_SET_ID ? refreshed : set));
            } else {
              parsed.sets.unshift(refreshed);
            }
            parsed.seedVersion = SEED_VERSION;
            cache = parsed;
            persist(parsed);
            return cache;
          }
          cache = parsed;
          return cache;
        }
      }
    } catch {
      // Malformed or unreadable — fall through and reseed.
    }
  }
  const seeded = buildSeedDatabase();
  cache = seeded;
  persist(seeded);
  return cache;
}

function emptySetProgress(): SetProgress {
  return { terms: {}, totalAnswered: 0, totalCorrect: 0, totalMissed: 0 };
}

function masteredCount(set: StudySet, progress: SetProgress | undefined): number {
  if (!progress) return 0;
  return set.terms.reduce((total, term) => total + (progress.terms[term.id]?.learned ? 1 : 0), 0);
}

function toSummary(set: StudySet, progress: SetProgress | undefined): SetSummary {
  return {
    id: set.id,
    title: set.title,
    description: set.description,
    subject: set.subject,
    termCount: set.terms.length,
    masteredCount: masteredCount(set, progress),
    createdAt: set.createdAt,
    updatedAt: set.updatedAt,
  };
}

export async function listSets(): Promise<SetSummary[]> {
  const db = load();
  return [...db.sets]
    .sort((a, b) => (a.updatedAt === b.updatedAt ? 0 : a.updatedAt < b.updatedAt ? 1 : -1))
    .map((set) => toSummary(set, db.progress.sets[set.id]));
}

export async function getSet(id: string): Promise<StudySet | null> {
  const db = load();
  return db.sets.find((set) => set.id === id) ?? null;
}

export interface CreateSetInput {
  title: string;
  description?: string;
  subject?: string;
  terms: { term: string; definition: string; termImage?: string | null; defImage?: string | null }[];
}

export async function createSet(input: CreateSetInput): Promise<StudySet> {
  const db = load();
  const now = new Date().toISOString();
  const terms: Term[] = input.terms
    .filter((item) => item.term.trim() && item.definition.trim())
    .map((item) => ({
      id: uid('t'),
      term: item.term.trim(),
      definition: item.definition.trim(),
      termImage: item.termImage ?? null,
      defImage: item.defImage ?? null,
    }));
  const set: StudySet = {
    id: uid('set'),
    title: input.title.trim() || 'Untitled study set',
    description: input.description?.trim() ?? '',
    subject: input.subject?.trim() ?? '',
    createdAt: now,
    updatedAt: now,
    terms,
  };
  db.sets.unshift(set);
  persist(db);
  return set;
}

export async function updateSet(
  id: string,
  patch: {
    title?: string;
    description?: string;
    subject?: string;
    terms?: { id?: string; term: string; definition: string; termImage?: string | null; defImage?: string | null }[];
    sections?: SetSection[];
  },
): Promise<StudySet | null> {
  const db = load();
  const set = db.sets.find((item) => item.id === id);
  if (!set) return null;
  if (typeof patch.title === 'string') set.title = patch.title.trim() || set.title;
  if (typeof patch.description === 'string') set.description = patch.description.trim();
  if (typeof patch.subject === 'string') set.subject = patch.subject.trim();
  if (Array.isArray(patch.terms)) {
    set.terms = patch.terms
      .filter((item) => item.term.trim() && item.definition.trim())
      .map((item) => ({
        id: item.id ?? uid('t'),
        term: item.term.trim(),
        definition: item.definition.trim(),
        termImage: item.termImage ?? null,
        defImage: item.defImage ?? null,
      }));
  }
  if (Array.isArray(patch.sections)) {
    const known = new Set(set.terms.map((term) => term.id));
    set.sections = patch.sections
      .map((section) => ({
        id: section.id,
        name: section.name.trim() || 'Untitled section',
        termIds: section.termIds.filter((id) => known.has(id)),
      }))
      .filter((section) => section.termIds.length > 0);
  } else if (Array.isArray(patch.terms) && set.sections) {
    // Editing cards can remove term ids that sections point at.
    const known = new Set(set.terms.map((term) => term.id));
    set.sections = set.sections
      .map((section) => ({ ...section, termIds: section.termIds.filter((id) => known.has(id)) }))
      .filter((section) => section.termIds.length > 0);
  }
  set.updatedAt = new Date().toISOString();
  persist(db);
  return set;
}

export async function deleteSet(id: string): Promise<boolean> {
  const db = load();
  const before = db.sets.length;
  db.sets = db.sets.filter((set) => set.id !== id);
  delete db.progress.sets[id];
  if (db.sets.length === before) return false;
  persist(db);
  return true;
}

export async function getProgress(): Promise<ProgressState> {
  const db = load();
  return { ...db.progress, sets: { ...db.progress.sets } };
}

export interface ProgressPatch {
  setId: string;
  terms?: Record<string, TermProgress>;
  answeredDelta?: number;
  correctDelta?: number;
  missedDelta?: number;
}

export async function recordProgress(patch: ProgressPatch): Promise<ProgressState> {
  const db = load();
  if (!db.progress.sets[patch.setId]) db.progress.sets[patch.setId] = emptySetProgress();
  const target = db.progress.sets[patch.setId];

  if (patch.terms) {
    target.terms = { ...target.terms, ...patch.terms };
  }
  const answered = Math.max(0, patch.answeredDelta ?? 0);
  const correct = Math.max(0, patch.correctDelta ?? 0);
  const missed = Math.max(0, patch.missedDelta ?? 0);

  target.totalAnswered += answered;
  target.totalCorrect += correct;
  target.totalMissed += missed;
  target.lastStudied = new Date().toISOString();
  db.progress.totalAnswered += answered;
  db.progress.totalCorrect += correct;

  persist(db);
  return { ...db.progress, sets: { ...db.progress.sets } };
}

/** Create the seed set on demand (e.g. after browser storage was cleared). */
export async function ensureSeed(): Promise<void> {
  load();
}
