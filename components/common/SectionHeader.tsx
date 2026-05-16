interface Props {
  title: string;
  right?: React.ReactNode;
}

export function SectionHeader({ title, right }: Props) {
  return (
    <div className="flex items-center gap-3 my-3">
      <span className="text-accent-amber">═══</span>
      <span className="text-accent-amber text-[11px] uppercase tracking-[0.2em] font-semibold whitespace-nowrap">
        {title}
      </span>
      <span className="flex-1 border-t border-border-accent" />
      {right}
    </div>
  );
}
