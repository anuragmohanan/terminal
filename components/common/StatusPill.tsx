import clsx from "clsx";

type Status =
  | "positive"
  | "negative"
  | "warning"
  | "neutral"
  | "amber"
  | "muted";

interface Props {
  status: Status;
  label: string;
  size?: "sm" | "md";
}

export function StatusPill({ status, label, size = "sm" }: Props) {
  const classes = {
    positive: "border-status-positive text-status-positive",
    negative: "border-status-negative text-status-negative",
    warning: "border-status-warning text-status-warning",
    neutral: "border-status-neutral text-status-neutral",
    amber: "border-accent-amber text-accent-amber",
    muted: "border-border-accent text-text-tertiary",
  }[status];
  const sz = size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-[11px] px-2 py-1";
  return (
    <span
      className={clsx(
        "inline-flex items-center border font-semibold uppercase tracking-wider",
        classes,
        sz,
      )}
    >
      {label}
    </span>
  );
}
