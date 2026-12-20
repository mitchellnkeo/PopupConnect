type StatusBadgeTone = "success" | "neutral" | "warning" | "danger";

const toneClass: Record<StatusBadgeTone, string> = {
  success: "bg-green-100 text-green-700",
  neutral: "bg-gray-100 text-gray-700",
  warning: "bg-orange-100 text-orange-800",
  danger: "bg-red-100 text-red-700",
};

type StatusBadgeProps = {
  label: string;
  tone?: StatusBadgeTone;
};

export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs uppercase tracking-wide ${toneClass[tone]}`}
    >
      {label}
    </span>
  );
}
