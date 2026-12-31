import { useEffect, useRef, useState } from 'react';
import {
  MAX_IMPORT_BYTES,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeCompanionText,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2 } from '../../types/guide';

const ROSTER_STORAGE_KEY = 'ff-guides:hero-telemetry:ffmq';
const FORBIDDEN_ROSTER_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function rosterKeyForUid(uid: string | null): string {
  return uid ? `${ROSTER_STORAGE_KEY}:uid:${uid}` : `${ROSTER_STORAGE_KEY}:guest`;
}

interface HeroTelemetry {
  currentRegion: string;
  benjaminLevel: string;
  activePartner: string;
  battlefieldsCleared: string;
  nextGoal: string;
}

const DEFAULT_TELEMETRY: HeroTelemetry = {
  currentRegion: '',
  benjaminLevel: '',
  activePartner: '',
  battlefieldsCleared: '',
  nextGoal: '',
};

function sanitizeTelemetry(input: Partial<HeroTelemetry>): HeroTelemetry {
  return {
    currentRegion: typeof input.currentRegion === 'string' ? sanitizeCompanionText(input.currentRegion, 64, 64) : '',
    benjaminLevel: typeof input.benjaminLevel === 'string' ? sanitizeCompanionText(input.benjaminLevel, 32, 32) : '',
    activePartner: typeof input.activePartner === 'string' ? sanitizeCompanionText(input.activePartner, 64, 64) : '',
    battlefieldsCleared: typeof input.battlefieldsCleared === 'string' ? sanitizeCompanionText(input.battlefieldsCleared, 32, 32) : '',
    nextGoal: typeof input.nextGoal === 'string' ? sanitizeCompanionText(input.nextGoal, 96, 96) : '',
  };
}

function loadTelemetry(uid: string | null): HeroTelemetry {
  try {
    const raw = window.localStorage.getItem(rosterKeyForUid(uid));
    if (!raw) return { ...DEFAULT_TELEMETRY };
    const parsed: unknown = JSON.parse(raw, (key, value) =>
      FORBIDDEN_ROSTER_KEYS.has(key) ? undefined : value,
    );
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return { ...DEFAULT_TELEMETRY };
    }
    return sanitizeTelemetry(parsed as Partial<HeroTelemetry>);
  } catch {
    return { ...DEFAULT_TELEMETRY };
  }
}

const BACKUP_TOO_LARGE = 'This backup file is too large. Choose a file no larger than 512 KB.';

function backupErrorMessage(error: string): string {
  switch (error) {
    case 'Backup file is empty.':
      return 'This backup file is empty.';
    case 'Backup file exceeds the 512 KiB safety limit.':
      return BACKUP_TOO_LARGE;
    case 'Unsupported backup schemaVersion.':
    case 'Backup is missing or uses an unsupported schemaVersion (expected 2).':
      return 'This guide cannot load that backup file version.';
    default:
      return error.startsWith('This backup belongs to ')
        ? 'This backup is for a different guide. Choose a Mystic Quest backup file.'
        : 'Invalid backup file. Choose a backup file saved from this guide.';
  }
}

interface NotesViewProps {
  state: GuideStateV2;
  ownerUid: string | null;
  allowedIds: Set<string>;
  onUpdateNotes: (notes: string, expectedUid?: string | null) => void;
  onReplaceState: (next: GuideStateV2, expectedUid?: string | null) => void;
  onResetProgress: (expectedUid?: string | null) => void;
  onOpenAuthModal: () => void;
}

export function NotesView({
  state,
  ownerUid,
  allowedIds,
  onUpdateNotes,
  onReplaceState,
  onResetProgress,
  onOpenAuthModal,
}: NotesViewProps) {
  const [telemetry, setTelemetry] = useState<HeroTelemetry>(() => loadTelemetry(ownerUid));
  const [notesDraft, setNotesDraft] = useState(state.notes);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notesDraftRef = useRef(notesDraft);
  notesDraftRef.current = notesDraft;
  const committedNotesRef = useRef(state.notes);
  committedNotesRef.current = state.notes;
  const onUpdateNotesRef = useRef(onUpdateNotes);
  onUpdateNotesRef.current = onUpdateNotes;
  const ownerUidRef = useRef(ownerUid);
  ownerUidRef.current = ownerUid;
  const lastOwnerUidRef = useRef(ownerUid);

  useEffect(() => {
    setTelemetry(loadTelemetry(ownerUid));
  }, [ownerUid]);

  useEffect(() => {
    setNotesDraft(state.notes);
  }, [state.notes]);

  useEffect(() => {
    if (lastOwnerUidRef.current !== ownerUid) {
      lastOwnerUidRef.current = ownerUid;
      setNotesDraft(state.notes);
      return;
    }
    const timer = window.setTimeout(() => {
      if (notesDraft !== state.notes) onUpdateNotes(notesDraft, ownerUid);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [notesDraft, state.notes, ownerUid, onUpdateNotes]);

  useEffect(() => {
    const capturedOwner = ownerUid;
    return () => {
      if (
        ownerUidRef.current === capturedOwner &&
        notesDraftRef.current !== committedNotesRef.current
      ) {
        onUpdateNotesRef.current(notesDraftRef.current, capturedOwner);
      }
    };
  }, [ownerUid]);

  const updateTelemetry = (patch: Partial<HeroTelemetry>) => {
    setTelemetry((prev) => {
      const next = sanitizeTelemetry({ ...prev, ...patch });
      try {
        window.localStorage.setItem(rosterKeyForUid(ownerUid), JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const handleExport = () => {
    setErrorMessage(null);
    const json = serializeBackupJson({ ...state, notes: notesDraft });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ffmq-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage('Backup file download started.');
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setStatusMessage(null);
    setErrorMessage(null);
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMessage(BACKUP_TOO_LARGE);
      return;
    }
    try {
      const importOwnerUid = ownerUid;
      const raw = await file.text();
      if (ownerUidRef.current !== importOwnerUid) return;
      const result = parseBackupJson(raw, allowedIds);
      if (!result.ok) {
        setErrorMessage(backupErrorMessage(result.error));
        return;
      }
      onReplaceState(result.state, importOwnerUid);
      setNotesDraft(result.state.notes);
      setStatusMessage('Backup loaded. Your checklist, settings, and journal notes have been restored.');
    } catch {
      setErrorMessage('Could not read the selected backup file.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crystal)]">
          Your Journey
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Hero’s Journal
        </h1>
      </div>

      <section className="ffmq-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Run Progress (Saved on This Device)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Current Region</span>
            <input
              type="text"
              maxLength={64}
              value={telemetry.currentRegion}
              onChange={(e) => updateTelemetry({ currentRegion: e.target.value })}
              placeholder="e.g. Aquaria / Fireburg"
              className="ffmq-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Benjamin Level (Max 41)</span>
            <input
              type="text"
              maxLength={32}
              value={telemetry.benjaminLevel}
              onChange={(e) => updateTelemetry({ benjaminLevel: e.target.value })}
              placeholder="e.g. Lv. 24"
              className="ffmq-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Active Partner</span>
            <input
              type="text"
              maxLength={64}
              value={telemetry.activePartner}
              onChange={(e) => updateTelemetry({ activePartner: e.target.value })}
              placeholder="Kaeli / Tristam / Phoebe / Reuben"
              className="ffmq-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Battlefields Cleared</span>
            <input
              type="text"
              maxLength={32}
              value={telemetry.battlefieldsCleared}
              onChange={(e) => updateTelemetry({ battlefieldsCleared: e.target.value })}
              placeholder="e.g. 13 / 20"
              className="ffmq-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Next Goal / Save Branch</span>
            <input
              type="text"
              maxLength={96}
              value={telemetry.nextGoal}
              onChange={(e) => updateTelemetry({ nextGoal: e.target.value })}
              placeholder="e.g. Grab Heal before Ice Pyramid!"
              className="ffmq-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
        </div>
      </section>

      <section className="ffmq-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Journal Notes (Sync When Signed In)
          </h2>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {notesDraft.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <textarea
          value={notesDraft}
          onChange={(e) => setNotesDraft(e.target.value.slice(0, MAX_NOTES_LENGTH))}
          onBlur={() => {
            if (notesDraft !== state.notes) onUpdateNotes(notesDraft, ownerUid);
          }}
          rows={6}
          placeholder="Note where you saved, what you picked up, or what you want to do next…"
          aria-label="Journal notes"
          className="ffmq-input mt-3 w-full rounded-xl p-3 text-sm"
        />
      </section>

      <section className="ffmq-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Backup File, Cloud Sync &amp; Reset
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={handleExport} className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold">
            Save Backup File
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Load Backup File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void handleImportFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Cloud Sync / Account
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="ffmq-btn-danger-soft rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress(ownerUid);
                  setNotesDraft('');
                  setTelemetry({ ...DEFAULT_TELEMETRY });
                  try {
                    window.localStorage.removeItem(rosterKeyForUid(ownerUid));
                  } catch {
                    // ignore
                  }
                  setConfirmReset(false);
                  setStatusMessage('Your guide progress has been reset.');
                }}
                className="ffmq-btn-danger-solid rounded-xl px-4 py-2 text-xs font-bold"
              >
                Confirm Permanent Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {statusMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-earth)]" role="status">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-danger)]" role="alert">
            {errorMessage}
          </p>
        )}
      </section>
    </div>
  );
}
