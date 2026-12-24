import { Code, FilmSlate, Lightbulb } from "@phosphor-icons/react";
import type { LaneId } from "@/data/writing";

const ICONS = { build: Code, essays: Lightbulb, films: FilmSlate };

export const LaneIcon = ({ lane, className }: { lane: LaneId; className?: string }) => {
  const Icon = ICONS[lane];
  return <Icon aria-hidden className={className} />;
};
