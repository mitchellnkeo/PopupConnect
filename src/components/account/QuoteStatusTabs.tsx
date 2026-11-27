import type { QuoteTab } from "../../lib/quoteInbox";

const TABS: { id: QuoteTab; label: string }[] = [
  { id: "all", label: "All quotes" },
  { id: "pending", label: "Pending quotes" },
  { id: "confirmed", label: "Confirmed quotes" },
];

type QuoteStatusTabsProps = {
  value: QuoteTab;
  counts: Record<QuoteTab, number>;
  onChange: (id: QuoteTab) => void;
};

export function QuoteStatusTabs({ value, counts, onChange }: QuoteStatusTabsProps) {
  return (
    <div role="tablist" aria-label="Quote status" className="flex flex-wrap items-center gap-5 border-gray-300 border-b pb-3">
      {TABS.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={[
              "inline-flex items-center gap-2 text-lg transition",
              selected
                ? "rounded-md bg-primary px-3 py-1.5 font-medium text-white"
                : "text-midnight hover:text-primary",
            ].join(" ")}
          >
            {tab.label}
            <span
              className={[
                "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-sm font-medium",
                selected ? "bg-white text-primary" : "bg-primary text-white",
              ].join(" ")}
            >
              {counts[tab.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
