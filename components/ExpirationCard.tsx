type Status = "expired" | "warning" | "ok";

type ExpirationCardProps = {
  id: string;
  name: string;
  expirationDate: string;
  status: Status;
  daysLeft?: number;
  tags?: string[];
  note?: string;
};

export function ExpirationCard({
  id,
  name,
  expirationDate,
  status,
  daysLeft,
  tags = [],
  note,
}: ExpirationCardProps) {
  const variants = {
    expired: {
      container:
        "relative rounded-lg bg-slate-900/70 backdrop-blur-md border border-red-500/40 p-3 shadow-lg hover:scale-[1.01] transition",
      badge:
        "absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30",
      badgeText: "🔴 Vencido",
      dateText: "mt-2 text-xs text-red-400",
      dateLabel: "Venció:",
    },
    warning: {
      container:
        "relative flex rounded-lg bg-slate-900/60 backdrop-blur-md border border-amber-400/20 p-3 shadow-md hover:scale-[1.01] transition",
      badge:
        "text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300",
      dateText: "mt-1 text-xs text-amber-300",
      dateLabel: "Vence:",
      sideLine: "absolute left-0 top-0 h-full w-1 bg-amber-400 rounded-l-lg",
    },
    ok: {
      container:
        "relative rounded-lg bg-slate-900/50 backdrop-blur-md border border-emerald-400/20 p-3 shadow-sm hover:scale-[1.01] transition",
      badge:
        "text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300",
      dateText: "mt-1 text-xs text-slate-400",
      dateLabel: "Vence:",
    },
  };

  const variant: {
    container: string;
    badge: string;
    dateText: string;
    dateLabel: string;
    badgeText?: string;
    sideLine?: string;
  } = variants[status];

  return (
    <div className={variant.container}>
      {/* Línea lateral (solo warning) */}
      {status === "warning" && <div className={variant?.sideLine} />}

      <div className={status === "warning" ? "w-full pl-2" : ""}>
        <div className="flex justify-between items-start">
          <span className="text-[10px] text-slate-500 font-mono">#{id}</span>

          {status === "expired" && (
            <span className={variant.badge}>{variant?.badgeText}</span>
          )}

          {status !== "expired" && daysLeft !== undefined && (
            <span className={variant.badge}>
              {status === "warning" ? "🟠" : "🟢"} {daysLeft} días
            </span>
          )}
        </div>

        <h2 className="text-sm font-semibold text-slate-100 mt-1">{name}</h2>

        {/* Tags solo en expired */}
        {tags.length > 0 && (
          <div className="flex gap-1 mt-1 text-[10px]">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className={variant.dateText}>
          {variant.dateLabel} {expirationDate}
        </div>

        {/* Nota solo en OK */}
        {note && (
          <p className="mt-1 text-[11px] text-slate-500 line-clamp-1">{note}</p>
        )}
      </div>
    </div>
  );
}
