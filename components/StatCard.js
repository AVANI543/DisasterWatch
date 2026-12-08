import { Activity, AlertTriangle, CheckCircle2, Siren } from "lucide-react";

const icons = { total: Activity, critical: Siren, active: AlertTriangle, resolved: CheckCircle2 };
export default function StatCard({ label, value, tone = "total", note }) {
  const Icon = icons[tone] || Activity;
  const color = tone === "critical" ? "text-danger bg-danger/10" : tone === "active" ? "text-warning bg-warning/10" : tone === "resolved" ? "text-accent bg-accent/10" : "text-sky-300 bg-sky-300/10";
  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <span className={`rounded-xl p-2 ${color}`}><Icon size={18}/></span>
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted">{note}</p>
    </div>
  );
}
