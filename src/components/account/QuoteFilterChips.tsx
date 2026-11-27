import type { QuoteChip, QuoteSort } from "../../lib/quoteInbox";

const SORTS: { id: QuoteSort; label: string }[] = [
  { id: "soonest", label: "Date: Soonest first" },
  { id: "latest", label: "Date: Latest first" },
];

const CHIPS: { id: QuoteChip; label: string }[] = [
  { id: "past", label: "Past quotes" },
  { id: "rejected", label: "Rejected quotes" },
  { id: "next60", label: "Next 60 days" },
  { id: "flagged", label: "Flagged" },
];

function chipClass(active: boolean) {
  return [
    "rounded-full border px-3.5 py-1.5 text-base transition",
    active
      ? "border-midnight bg-midnight text-white"
      : "border-gray-300 bg-white text-midnight hover:border-midnight/40",
  ].join(" ");
}

type QuoteFilterChipsProps = {
  sort: QuoteSort;
  chips: QuoteChip[];
  onSortChange: (sort: QuoteSort) => void;
  onToggleChip: (chip: QuoteChip) => void;
};

export function QuoteFilterChips({ sort, chips, onSortChange, onToggleChip }: QuoteFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Quote filters">
      {SORTS.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={sort === item.id}
          className={chipClass(sort === item.id)}
          onClick={() => onSortChange(item.id)}
        >
          {item.label}
        </button>
      ))}
      {CHIPS.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={chips.includes(item.id)}
          className={chipClass(chips.includes(item.id))}
          onClick={() => onToggleChip(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
