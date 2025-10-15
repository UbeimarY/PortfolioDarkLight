export default function SectionHeader({
  title,
  subtitle,
  period,
}: {
  title: string;
  subtitle?: string;
  period?: string;
}) {
  return (
    <header className="ui-card-head">
      <div className="flex flex-col">
        <h3 className="text-2xl font-extrabold text-[color:var(--text)]">{title}</h3>
        {subtitle ? <p className="ui-muted text-sm">{subtitle}</p> : null}
      </div>
      {period ? (
        <span className="bg-[color:var(--pill-bg)] rounded-lg text-[color:var(--pill-text)] text-sm px-4 py-2">
          {period}
        </span>
      ) : null}
    </header>
  );
}