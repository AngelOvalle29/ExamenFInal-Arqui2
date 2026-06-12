import type { Character } from "../types";

const STATUS_COLOR: Record<Character["status"], string> = {
  Alive: "bg-emerald-500",
  Dead: "bg-rose-500",
  unknown: "bg-zinc-400",
};

export function StatusBadge({ status }: { status: Character["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-zinc-200">
      <span
        className={`h-2.5 w-2.5 rounded-full ${STATUS_COLOR[status]}`}
        aria-hidden
      />
      {status}
    </span>
  );
}
