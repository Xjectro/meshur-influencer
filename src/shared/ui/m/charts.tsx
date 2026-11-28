/** Small dependency-free SVG charts in the dashboard style. */

export function LineChart({ points, labels, height = 220, format }: {
  points: { date: string; value: number; previous?: number }[];
  labels: { current: string; previous: string };
  height?: number;
  format: (n: number) => string;
}) {
  const W = 640, H = height, P = { l: 44, r: 8, t: 12, b: 26 };
  const max = Math.max(1, ...points.flatMap((p) => [p.value, p.previous ?? 0]));
  const nice = Math.ceil(max / 4 / Math.pow(10, Math.floor(Math.log10(max / 4 || 1)))) * Math.pow(10, Math.floor(Math.log10(max / 4 || 1))) * 4;
  const x = (i: number) => P.l + (i * (W - P.l - P.r)) / Math.max(1, points.length - 1);
  const y = (v: number) => P.t + (H - P.t - P.b) * (1 - v / nice);
  const path = (k: 'value' | 'previous') => points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p[k] ?? 0).toFixed(1)}`).join(' ');
  const area = `${path('value')} L${x(points.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const ticks = [0, 1, 2, 3, 4].map((i) => (nice / 4) * i);
  const every = Math.ceil(points.length / 6);
  const hasPrev = points.some((p) => p.previous !== undefined);
  return (
    <div>
      <div className="mb-3 flex gap-4 text-[12px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded bg-primary" />{labels.current}</span>
        {hasPrev && <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded border-t border-dashed border-muted-foreground" />{labels.previous}</span>}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
        <defs>
          <linearGradient id="lc-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.22" />
            <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="hsl(var(--border))" />
            <text x={P.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="hsl(var(--muted-foreground))">{format(t)}</text>
          </g>
        ))}
        {points.map((p, i) => i % every === 0 && (
          <text key={p.date} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))">{p.date.slice(5).replace('-', '/')}</text>
        ))}
        <path d={area} fill="url(#lc-fill)" />
        {hasPrev && <path d={path('previous')} fill="none" stroke="hsl(var(--muted-foreground))" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />}
        <path d={path('value')} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <circle key={i} cx={x(i)} cy={y(p.value)} r="9" fill="transparent">
            <title>{`${p.date}: ${format(p.value)}`}</title>
          </circle>
        ))}
      </svg>
    </div>
  );
}

export function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const top = data.reduce((a, b) => (b.value > a.value ? b : a), data[0]);
  return (
    <div className="flex h-48 items-end gap-2.5">
      {data.map((d) => {
        const isTop = d === top && d.value > 0;
        return (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            {isTop && <span className="text-[12px] font-semibold">{d.value}</span>}
            <div title={`${d.label}: ${d.value}`}
              className={`w-full rounded-xl transition-all ${isTop ? 'bg-primary' : 'bg-secondary'}`}
              style={{ height: `${Math.max(8, (d.value / max) * 140)}px` }} />
            <span className={`text-[12px] ${isTop ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Semicircle of ticks, filled up to `value` percent. */
export function Gauge({ value, caption }: { value: number; caption?: string }) {
  const n = 36, filled = Math.round((value / 100) * n);
  return (
    <div className="mx-auto w-full max-w-[260px]">
      <div className="relative">
      <svg viewBox="0 0 200 110" className="w-full">
        {Array.from({ length: n }, (_, i) => {
          const a = Math.PI - (i / (n - 1)) * Math.PI;
          const r1 = 78, r2 = 96;
          return (
            <line key={i} x1={100 + r1 * Math.cos(a)} y1={100 - r1 * Math.sin(a)} x2={100 + r2 * Math.cos(a)} y2={100 - r2 * Math.sin(a)}
              stroke={i < filled ? 'hsl(var(--success))' : 'hsl(var(--border))'} strokeWidth="4" strokeLinecap="round" />
          );
        })}
      </svg>
      {/* The number sits inside the arc; the caption goes underneath so it never crosses the ticks. */}
      <div className="absolute inset-x-0 bottom-1 text-center text-[34px] leading-none font-semibold">{value}%</div>
      </div>
      {caption && <div className="mt-2 text-center text-[12px] text-muted-foreground">{caption}</div>}
    </div>
  );
}
