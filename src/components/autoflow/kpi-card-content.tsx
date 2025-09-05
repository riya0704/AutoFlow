import { CheckCircle2 } from "lucide-react";

interface KpiCardContentProps {
  kpis: string[];
}

export function KpiCardContent({ kpis }: KpiCardContentProps) {
  if (kpis.length === 0) {
    return <p className="text-muted-foreground">KPIs will be generated here.</p>;
  }

  return (
    <ul className="space-y-3">
      {kpis.map((kpi, index) => (
        <li key={index} className="flex items-start gap-3">
          <CheckCircle2 className="size-5 text-green-500 mt-1 flex-shrink-0" />
          <p className="text-foreground">{kpi}</p>
        </li>
      ))}
    </ul>
  );
}
