interface ResultCardProps {
  label: string;
  value: string | number | null;
  unit?: string;
  highlight?: boolean;
  description?: string;
}

export function ResultCard({
  label,
  value,
  unit,
  highlight,
  description,
}: ResultCardProps) {
  const displayValue =
    value === null
      ? "—"
      : typeof value === "number"
        ? value.toFixed(4).replace(/\.?0+$/, "")
        : value;

  return (
    <div
      className={[
        "rounded-lg p-3 border transition-colors",
        highlight ? "bg-teal/10 border-teal/30" : "bg-muted/30 border-border",
      ].join(" ")}
    >
      <p className="text-xs text-muted-foreground mb-0.5 font-medium uppercase tracking-wider">
        {label}
      </p>
      <div className="flex items-baseline gap-1.5">
        <span
          className={[
            "text-xl font-semibold",
            highlight ? "text-teal" : "text-foreground",
          ].join(" ")}
        >
          {displayValue}
        </span>
        {unit && value !== null && (
          <span className="text-sm text-muted-foreground">{unit}</span>
        )}
      </div>
      {description && (
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      )}
    </div>
  );
}
