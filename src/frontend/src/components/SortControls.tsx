import { Clock, SlidersHorizontal, Star, Zap } from "lucide-react";
import type { SortOption } from "../types";

interface SortControlsProps {
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  count: number;
  isLoading: boolean;
}

const SORT_OPTIONS: {
  value: SortOption;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "recent",
    label: "Recently Added",
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  {
    value: "sponsored",
    label: "Sponsored First",
    icon: <Zap className="w-3.5 h-3.5" />,
  },
  {
    value: "premium",
    label: "Premium First",
    icon: <Star className="w-3.5 h-3.5" />,
  },
];

const ACTIVE_STYLES: Record<SortOption, React.CSSProperties> = {
  recent: {
    background: "oklch(0.52 0.20 145)",
    color: "oklch(0.99 0.005 0)",
    boxShadow: "0 1px 4px oklch(0.52 0.20 145 / 0.4)",
  },
  sponsored: {
    background: "oklch(0.78 0.20 78)",
    color: "oklch(0.18 0.06 60)",
    boxShadow: "0 1px 4px oklch(0.78 0.20 78 / 0.4)",
  },
  premium: {
    background: "oklch(0.45 0.18 145)",
    color: "oklch(0.99 0.005 0)",
    boxShadow: "0 1px 4px oklch(0.45 0.18 145 / 0.4)",
  },
};

export function SortControls({
  sort,
  onSortChange,
  count,
  isLoading,
}: SortControlsProps) {
  return (
    <div
      className="flex items-center justify-between gap-4 mb-8 flex-wrap"
      data-ocid="sort-controls"
    >
      {/* Count */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <SlidersHorizontal
          className="w-4 h-4"
          style={{ color: "oklch(0.52 0.20 145)" }}
        />
        <span>
          {isLoading
            ? "Loading..."
            : `${count} listing${count !== 1 ? "s" : ""}`}
        </span>
      </div>

      {/* Toggle buttons */}
      <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border">
        {SORT_OPTIONS.map(({ value, label, icon }) => {
          const isActive = sort === value;
          return (
            <button
              type="button"
              key={value}
              onClick={() => onSortChange(value)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={
                isActive
                  ? ACTIVE_STYLES[value]
                  : { color: "oklch(var(--muted-foreground))" }
              }
              aria-pressed={isActive}
              data-ocid={`sort-btn-${value}`}
            >
              {icon}
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
