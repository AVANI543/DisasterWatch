 "use client";
import { useMemo, useState } from "react";
import { Activity, Bell, ChevronRight, CloudLightning, MapPin, Plus, ShieldAlert, ShieldCheck, Siren, Waves } from "lucide-react";
import StatCard from "../components/StatCard";
import IncidentForm from "../components/IncidentForm";
import IncidentList from "../components/IncidentList";
import { useIncidents } from "../context/IncidentContext";

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const { incidents, ready } = useIncidents();
  const stats = useMemo(() => ({
    total: incidents.length,
    critical: incidents.filter(x=>x.severity==="Critical" && x.status!=="Resolved").length,
    active: incidents.filter(x=>x.status==="Active" || x.status==="Responding").length,
    resolved: incidents.filter(x=>x.status==="Resolved").length
  }), [incidents]);

  return (
    <main className="min-h-screen grid-bg">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1220]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3"><div className="rounded-xl bg-accent/10 p-2.5 text-accent"><ShieldAlert size={23}/></div><div><h1 className="text-lg font-extrabold tracking-tight">Disaster<span className="text-accent">Watch</span></h1><p className="text-[10px] uppercase tracking-[.22em] text-muted">Emergency intelligence</p></div></div>
          <div className="flex items-center gap-3"><span className="hidden items-center gap-2 text-xs text-muted sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-accent"></span> Prototype system online</span><button onClick={()=>setShowForm(true)} className="btn-primary flex items-center gap-2 text-sm"><Plus size={16}/> <span className="hidden sm:inline">Report incident</span><span className="sm:hidden">Report</span></button></div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9">
        <section className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.24em] text-accent">Situation overview</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Disaster monitoring <span className="text-slate-500">dashboard</span></h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">A centralized workspace to review incident reports, assess potential risks and coordinate response priorities.</p></div>
          <div className="panel flex items-center gap-3 px-4 py-3"><div className="rounded-lg bg-accent/10 p-2 text-accent"><ShieldCheck size={20}/></div><div><p className="text-xs text-muted">System status</p><p className="text-sm font-semibold">Monitoring workspace active</p></div></div>
        </section>

        <section className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Total incidents" value={stats.total} tone="total" note="Reports recorded"/>
          <StatCard label="Critical alerts" value={stats.critical} tone="critical" note="Require priority review"/>
          <StatCard label="Active response" value={stats.active} tone="active" note="Active or responding"/>
          <StatCard label="Resolved" value={stats.resolved} tone="resolved" note="Marked as resolved"/>
        </section>

        <section className="mb-7 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="panel relative overflow-hidden p-5 sm:p-6">
            <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl"></div>
            <div className="relative flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">Early alert workflow</p><h3 className="mt-2 text-xl font-bold">From report to response</h3><p className="mt-2 max-w-lg text-sm leading-6 text-muted">Capture an observation, use AI to assess the report, then update its response status as the situation develops.</p></div><div className="hidden rounded-2xl border border-accent/20 bg-accent/10 p-4 text-accent sm:block"><Activity size={30}/></div></div>
            <div className="relative mt-6 grid grid-cols-3 gap-2">
              {[["01","Report","Capture details"],["02","Assess","AI risk review"],["03","Respond","Track status"]].map(([n,t,d])=><div key={n} className="rounded-xl border border-white/10 bg-black/10 p-3"><p className="text-xs font-bold text-accent">{n}</p><p className="mt-2 text-sm font-semibold">{t}</p><p className="mt-1 text-[11px] text-muted">{d}</p></div>)}
            </div>
          </div>
          <div className="panel p-5">
            <div className="flex items-center gap-2 text-warning"><Bell size={18}/><h3 className="font-bold text-white">Response reminder</h3></div>
            <p className="mt-3 text-sm leading-6 text-muted">AI assessments are decision-support suggestions only. Verify reports with trusted sources and follow official emergency procedures.</p>
            <div className="mt-4 rounded-xl border border-warning/20 bg-warning/[.06] p-3 text-xs leading-5 text-warning">This is an academic prototype. It does not connect to live sensors, automatically verify disasters or dispatch emergency services.</div>
          </div>
        </section>

        <IncidentList limit={undefined}/>
        <footer className="py-7 text-center text-xs text-muted">DisasterWatch · AI-assisted disaster monitoring prototype · For academic demonstration</footer>
      </div>
      {showForm && <IncidentForm onClose={()=>setShowForm(false)}/>}
    </main>
  );
}
