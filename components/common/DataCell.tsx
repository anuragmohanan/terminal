import clsx from "clsx";

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  size?: "sm" | "md" | "lg";
  color?: "amber" | "white" | "positive" | "negative" | "neutral" | "warning";
  className?: string;
}

export function DataCell({
  label,
  value,
  sub,
  size = "md",
  color = "white",
  className,
}: Props) {
  const colorClass = {
    amber: "text-accent-amber",
    white: "text-text-primary",
    positive: "text-status-positive",
    negative: "text-status-negative",
    neutral: "text-status-neutral",
    warning: "text-status-warning",
  }[color];
  const sizeClass = {
    sm: "text-[14px]",
    md: "text-[18px]",
    lg: "text-[24px]",
  }[size];
  return (
    <div className={clsx("border border-border-primary p-3", className)}>
      <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
        {label}
      </div>
      <div className={clsx("font-semibold mt-1", sizeClass, colorClass)}>
        {value}
      </div>
      {sub && (
        <div className="text-[10px] text-text-tertiary mt-0.5">{sub}</div>
      )}
    </div>
  );
}
