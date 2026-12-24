import { useRef, type KeyboardEvent } from "react";
import { LaneIcon } from "@/components/writing/LaneIcon";
import { OPEN_LANES, type LaneId } from "@/data/writing";
import { cn } from "@/lib/utils";

/** One tab per lane that has posts, one gliding pill. Arrow keys, Home and End move between tabs. */
export const LaneTabs = ({ value, onChange }: { value: LaneId; onChange: (id: LaneId) => void }) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = OPEN_LANES.findIndex((l) => l.id === value);

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: OPEN_LANES.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + OPEN_LANES.length) % OPEN_LANES.length;
    onChange(OPEN_LANES[i].id);
    refs.current[i]?.focus();
  };

  return (
    <div role="tablist" aria-label="Writing sections" onKeyDown={onKeyDown} className="relative grid w-full max-w-[640px] rounded-full border border-ink/10 bg-white/75 p-1 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.3)] backdrop-blur-md" style={{ gridTemplateColumns: `repeat(${OPEN_LANES.length}, minmax(0, 1fr))` }}>
      <span aria-hidden className="absolute inset-y-1 left-1 rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.34,1.25,0.5,1)] motion-reduce:transition-none" style={{ width: `calc((100% - 8px) / ${OPEN_LANES.length})`, transform: `translateX(${index * 100}%)` }} />
      {OPEN_LANES.map((l, i) => (
        <button
          key={l.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`lane-tab-${l.id}`}
          aria-selected={l.id === value}
          aria-controls="lane-panel"
          tabIndex={l.id === value ? 0 : -1}
          onClick={() => onChange(l.id)}
          data-sfx="tap"
          className={cn("no-scale relative flex min-h-[44px] items-center justify-center gap-2 rounded-full px-2 text-[13px] font-medium leading-tight transition-colors duration-300 sm:text-sm", l.id === value ? "text-white" : "text-ink/65 hover:text-ink")}
        >
          <LaneIcon lane={l.id} className="hidden h-4 w-4 shrink-0 sm:block" />
          {l.name}
        </button>
      ))}
    </div>
  );
};
