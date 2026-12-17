import { useEffect, useId, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cog,
  DraftingCompass,
  Orbit,
  PenTool,
  Pyramid,
  Search,
  Telescope,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  chapterById,
  chapterSpans,
  milestones,
  sceneLabel,
  type SceneId,
} from "@/data/timeline";
import { EraBackdrop } from "@/components/era-scene";
import { Formula } from "@/components/formula";

type SealGlyph = LucideIcon | ((props: { strokeWidth?: number; "aria-hidden"?: boolean | "true" }) => React.ReactElement);

function SpearIcon({ strokeWidth = 2, ...rest }: { strokeWidth?: number; "aria-hidden"?: boolean | "true" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden={rest["aria-hidden"]}>
      <path d="M3 21 13 11" />
      <path d="M10.5 5.5 20 3.2 17.8 12.6 13 11 10.5 5.5z" />
    </svg>
  );
}

function TabletIcon({ strokeWidth = 2, ...rest }: { strokeWidth?: number; "aria-hidden"?: boolean | "true" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden={rest["aria-hidden"]}>
      <rect x="5" y="3" width="14" height="18" rx="1.6" />
      <path d="M8 8.2 12 9.8" />
      <path d="M8 12.2 13.2 13.8" />
      <path d="M8 16.2 12 17.8" />
    </svg>
  );
}

function AbacusIcon({ strokeWidth = 2, ...rest }: { strokeWidth?: number; "aria-hidden"?: boolean | "true" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden={rest["aria-hidden"]}>
      <rect x="3.5" y="4" width="17" height="16" rx="1.6" />
      <path d="M9 4v16M15 4v16" />
      <circle cx="9" cy="9" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="9" cy="15.2" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

const sceneIcon: Record<SceneId, SealGlyph> = {
  cave: SpearIcon,
  ziggurat: TabletIcon,
  nile: Pyramid,
  columns: DraftingCompass,
  pattern: AbacusIcon,
  dome: PenTool,
  observatory: Telescope,
  gears: Cog,
  orbits: Orbit,
};

const total = milestones.length;

function clampIndex(index: number): number {
  return Math.max(0, Math.min(total - 1, index));
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HistoriaApp() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lockUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState<number | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchId = useId();
  const current = milestones[active];
  const Icon = sceneIcon[current.scene];
  const chapter = chapterById(current.chapter);
  const spans = chapterSpans();

  function scrollToIndex(index: number, behavior: ScrollBehavior) {
    const scroller = scrollerRef.current;
    const slot = scroller?.querySelector<HTMLElement>("[data-slot]");
    if (!scroller || !slot) return;
    lockUntil.current = performance.now() + (behavior === "smooth" ? 800 : 60);
    scroller.scrollTo({ left: clampIndex(index) * slot.offsetWidth, behavior });
  }

  function go(index: number, openManuscript: boolean) {
    const next = clampIndex(index);
    setActive(next);
    scrollToIndex(next, prefersReducedMotion() ? "auto" : "smooth");
    if (openManuscript) setReading(next);
  }

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const found = milestones.findIndex((item) => item.id === hash);
    if (found >= 0) {
      setActive(found);
      requestAnimationFrame(() => scrollToIndex(found, "auto"));
    }
  }, []);

  useEffect(() => {
    const item = milestones[active];
    document.title = `${item.title} · Historia de Mathematica`;
    const hash = window.location.hash.replace(/^#/, "");
    const hashed = milestones.findIndex((entry) => entry.id === hash);
    if (hashed >= 0 && hashed !== active) return;
    if (hash !== item.id) window.history.replaceState(null, "", `#${item.id}`);
  }, [active]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const handle = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      lockUntil.current = 0;
      el.scrollLeft += event.deltaY;
    };
    el.addEventListener("wheel", handle, { passive: false });
    return () => el.removeEventListener("wheel", handle);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (typing) return;
      if (indexOpen) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(active + 1, reading !== null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(active - 1, reading !== null);
      } else if (event.key === "/" && reading === null) {
        event.preventDefault();
        setIndexOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, indexOpen, reading]);

  function onScroll() {
    if (performance.now() < lockUntil.current) return;
    const scroller = scrollerRef.current;
    const slot = scroller?.querySelector<HTMLElement>("[data-slot]");
    if (!scroller || !slot || slot.offsetWidth === 0) return;
    const next = clampIndex(Math.round(scroller.scrollLeft / slot.offsetWidth));
    setActive((prev) => (prev === next ? prev : next));
  }

  const needle = total === 1 ? 0 : (active / (total - 1)) * 100;
  const readingItem = reading === null ? null : milestones[reading];

  return (
    <div className="app-shell">
      <EraBackdrop scene={current.scene} />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Icon strokeWidth={1.6} />
          </span>
          <p className="wordmark">
            Historia
            <span className="wordmark-sub">de Mathematica</span>
          </p>
        </div>
        <p className="era-chip">
          <span className="era-kicker">{sceneLabel[current.scene]}</span>
          {chapter.name}
        </p>
        <div className="top-actions">
          <p className="count tabular-nums">
            {active + 1}
            <span className="count-of"> / {total}</span>
          </p>
          <button type="button" className="index-button" onClick={() => setIndexOpen(true)}>
            <BookOpen strokeWidth={1.75} aria-hidden="true" />
            Register
          </button>
        </div>
      </header>

      <main className="stage">
        <div className="caption" aria-live="polite">
          <p className="eyebrow">
            {current.label}
            <span className="eyebrow-dot" aria-hidden="true" />
            {current.place}
          </p>
          <h1 className="hero-title">{current.title}</h1>
          <p className="people">{current.people}</p>
        </div>

        <div className="seal-band" aria-label="Zeitstrahl">
          <button
            type="button"
            className="nudge nudge-left"
            onClick={() => go(active - 1, false)}
            disabled={active === 0}
            aria-label="Vorherige Entdeckung"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <div className="scroller-wrap">
            <div className="gold-line" aria-hidden="true" />
            <div
              ref={scrollerRef}
              className="scroller"
              onScroll={onScroll}
              onPointerDown={() => {
                lockUntil.current = 0;
              }}
            >
              <div className="track">
                <div className="spacer" />
                {milestones.map((milestone, index) => {
                  const SealIcon = sceneIcon[milestone.scene];
                  const selected = index === active;
                  return (
                    <div className="slot" data-slot="" key={milestone.id}>
                      <button
                        type="button"
                        className={selected ? "seal is-active" : "seal"}
                        aria-current={selected ? "true" : undefined}
                        aria-label={`${milestone.label}. ${milestone.title}`}
                        onClick={() => go(index, true)}
                      >
                        <SealIcon strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
                <div className="spacer" />
              </div>
            </div>
          </div>
          <button
            type="button"
            className="nudge nudge-right"
            onClick={() => go(active + 1, false)}
            disabled={active === total - 1}
            aria-label="Nächste Entdeckung"
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
        <p className="scroll-hint">Ziehe die Linie oder nutze die Pfeiltasten. Tippe ein Glas-Icon für die ganze Geschichte.</p>
      </main>

      <footer className="atlas">
        <div
          className="atlas-track"
          role="slider"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={active + 1}
          aria-valuetext={`${current.title}, ${current.label}`}
          aria-label="Position auf dem Zeitstrahl"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(active + 1, false);
            if (event.key === "ArrowLeft") go(active - 1, false);
          }}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const ratio = (event.clientX - rect.left) / rect.width;
            go(Math.round(ratio * (total - 1)), false);
          }}
        >
          <span className="atlas-fill" style={{ width: `${needle}%` }} />
          <span className="atlas-pip" style={{ left: `${needle}%` }} />
        </div>
        <div className="chapter-row">
          {spans.map((span) => (
            <button
              key={span.chapter.id}
              type="button"
              className={span.chapter.id === current.chapter ? "chapter is-on" : "chapter"}
              onClick={() => go(span.start, false)}
            >
              <span className="chapter-name">{span.chapter.name}</span>
              <span className="chapter-span">{span.chapter.span}</span>
            </button>
          ))}
        </div>
      </footer>

      <Dialog.Root open={readingItem !== null} onOpenChange={(open) => !open && setReading(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-card">
            {readingItem ? (
              <Manuscript
                index={reading ?? 0}
                onPrev={() => go((reading ?? 0) - 1, true)}
                onNext={() => go((reading ?? 0) + 1, true)}
              />
            ) : (
              <>
                <Dialog.Title className="sr-only">Entdeckung</Dialog.Title>
                <Dialog.Description className="sr-only">Notiz geschlossen.</Dialog.Description>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root
        open={indexOpen}
        onOpenChange={(open) => {
          setIndexOpen(open);
          if (!open) setQuery("");
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-card index-card">
            <div className="dialog-head">
              <Dialog.Title className="dialog-title">Register der Entdeckungen</Dialog.Title>
              <Dialog.Description className="sr-only">
                Suche und springe zu einer Entdeckung auf der Linie.
              </Dialog.Description>
              <Dialog.Close className="close-button" aria-label="Register schließen">
                <X aria-hidden="true" />
              </Dialog.Close>
            </div>
            <label className="search-label" htmlFor={searchId}>
              <Search aria-hidden="true" />
              <input
                id={searchId}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Menschen, Ideen, Orte suchen"
              />
            </label>
            <IndexList
              query={query}
              active={active}
              onPick={(index) => {
                setIndexOpen(false);
                setQuery("");
                go(index, true);
              }}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function Manuscript({
  index,
  onPrev,
  onNext,
}: {
  index: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = milestones[index];
  const chapter = chapterById(item.chapter);
  return (
    <>
      <div className="dialog-head">
        <p className="dialog-kicker">
          {item.label}
          <span className="eyebrow-dot" aria-hidden="true" />
          {chapter.name}
        </p>
        <Dialog.Close className="close-button" aria-label="Notiz schließen">
          <X aria-hidden="true" />
        </Dialog.Close>
      </div>
      <Dialog.Title className="dialog-title">{item.title}</Dialog.Title>
      <p className="dialog-people">{item.people}</p>
      <p className="dialog-place">{item.place}</p>
      {item.formula ? (
        <div className="formula-panel">
          <Formula tex={item.formula} />
        </div>
      ) : null}
      <h2 className="section-label">Was es ist</h2>
      <Dialog.Description className="manuscript-body">{item.summary}</Dialog.Description>
      <h2 className="section-label">Wofür man es brauchte</h2>
      <p className="manuscript-body">{item.uses}</p>
      <div className="manuscript-nav">
        <button type="button" onClick={onPrev} disabled={index === 0}>
          <ChevronLeft aria-hidden="true" />
          Früher
        </button>
        <span className="tabular-nums">
          {index + 1} / {total}
        </span>
        <button type="button" onClick={onNext} disabled={index === total - 1}>
          Später
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

function IndexList({
  query,
  active,
  onPick,
}: {
  query: string;
  active: number;
  onPick: (index: number) => void;
}) {
  const needle = query.trim().toLowerCase();
  const matches = milestones
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (!needle) return true;
      const haystack = [item.title, item.people, item.place, item.label, item.summary, item.uses]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });

  if (matches.length === 0) {
    return <p className="empty-index">Nichts auf der Linie passt dazu.</p>;
  }

  return (
    <div className="index-list">
      {matches.map(({ item, index }) => (
        <button
          key={item.id}
          type="button"
          className={index === active ? "index-row is-on" : "index-row"}
          onClick={() => onPick(index)}
        >
          <span className="index-label">{item.label}</span>
          <span className="index-title">{item.title}</span>
          <span className="index-people">{item.people}</span>
        </button>
      ))}
    </div>
  );
}
