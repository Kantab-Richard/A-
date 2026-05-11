export function StatsCards({
  items,
}: {
  items: Array<{ label: string; value: string | number; helper?: string }>;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="surface rounded-[28px] p-6">
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className="mt-3 text-4xl font-black text-[var(--brand)]">{item.value}</p>
          {item.helper ? <p className="mt-2 text-sm text-slate-500">{item.helper}</p> : null}
        </div>
      ))}
    </div>
  );
}
