import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV_TABS } from '../../data/guideMeta';
import {
  CORE_SEARCH_DOCS,
  loadExtendedSearchDocs,
  mergeSearchDocs,
  searchDocs,
  type SearchDoc,
} from '../../data/searchIndex';
import type { EditionMode, NavTabId } from '../../types/guide';

const TAB_LABELS: Record<NavTabId, string> = Object.fromEntries(
  NAV_TABS.map((t) => [t.id, t.shortLabel]),
) as Record<NavTabId, string>;

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  editionMode,
  spoilerSafe,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extendedDocs, setExtendedDocs] = useState<SearchDoc[]>([]);
  const [loadingExt, setLoadingExt] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    setActiveIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(focusTimer);
      window.setTimeout(() => {
        if (previousFocusRef.current?.isConnected) {
          previousFocusRef.current.focus();
        } else {
          document.getElementById('main-content')?.focus();
        }
      }, 0);
    };
  }, [open]);

  useEffect(() => {
    if (!open || extendedDocs.length > 0) return;
    let cancelled = false;
    setLoadingExt(true);
    void loadExtendedSearchDocs()
      .then((docs) => {
        if (!cancelled) setExtendedDocs(docs);
      })
      .catch(() => {
        // Offline or rotated chunk: core search stays functional
      })
      .finally(() => {
        if (!cancelled) setLoadingExt(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, extendedDocs.length]);

  const allDocs = useMemo(
    () => mergeSearchDocs(CORE_SEARCH_DOCS, extendedDocs),
    [extendedDocs],
  );

  const results = useMemo(() => {
    if (!query.trim()) return allDocs.slice(0, 12);
    return searchDocs(allDocs, query, { editionMode, spoilerSafe, limit: 24 });
  }, [allDocs, query, editionMode, spoilerSafe]);

  useEffect(() => {
    if (activeIndex >= results.length) setActiveIndex(0);
  }, [results.length, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (!dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          } else if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (results.length > 0 ? (idx + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) =>
          results.length > 0 ? (idx - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const chosen = results[activeIndex];
        const target = chosen.stopId !== undefined ? chosen.stopId || undefined : chosen.id;
        onNavigate(chosen.tab, target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onNavigate, onClose]);

  const activeDescendantId = results[activeIndex] ? `cmd-opt-${results[activeIndex].id}` : undefined;

  useEffect(() => {
    if (open && activeDescendantId) {
      document.getElementById(activeDescendantId)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open, activeDescendantId]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-3 pt-4 sm:p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Global guide search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="ffmq-card flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl sm:max-h-[calc(100dvh-5rem)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-crystal)]">
            ⌘K
          </span>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="cmd-palette-listbox"
            aria-activedescendant={activeDescendantId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search items, spells, enemies, and places…"
            aria-label="Search Mystic Quest guide"
            className="w-full rounded-lg bg-transparent px-1 py-0.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-lg px-2 py-1 font-mono text-xs"
            aria-label="Close search (Esc)"
          >
            ESC
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {results.length === 0 && (
            <p role="status" aria-live="polite" className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]">
              No matches for &ldquo;{query}&rdquo;. Try &ldquo;Steel Shield&rdquo;, &ldquo;Falls Basin&rdquo;,
              or &ldquo;Battlefield 2&rdquo;.
            </p>
          )}
          <ul
            id="cmd-palette-listbox"
            role="listbox"
            aria-label="Search results"
            className={results.length === 0 ? 'hidden' : 'space-y-1'}
          >
            {results.map((doc, idx) => {
              const displayTitle = spoilerSafe ? doc.safeTitle : doc.fullTitle;
              const displaySubtitle = spoilerSafe ? doc.safeSubtitle : doc.fullSubtitle;
              const isSelected = idx === activeIndex;
              const target = doc.stopId !== undefined ? doc.stopId || undefined : doc.id;
              return (
                <li
                  key={doc.id}
                  id={`cmd-opt-${doc.id}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onNavigate(doc.tab, target);
                    onClose();
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'ffmq-callout-crystal text-[var(--ink-primary)]'
                      : 'hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                      {displayTitle}
                    </p>
                    <p className="truncate text-xs text-[var(--ink-secondary)]">
                      {displaySubtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--accent-fire)]">
                    {TAB_LABELS[doc.tab]}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
          <span>
            {loadingExt
              ? 'Loading Battlefields, Gear, Spells & Bestiary…'
              : `${allDocs.length} guide entries`}
          </span>
          <span className="font-mono">↑↓ navigate · Enter open</span>
        </div>
      </div>
    </div>
  );
}
