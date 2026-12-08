 "use client";
import { useState } from "react";
import { MapPin, Trash2, Check, ChevronDown } from "lucide-react";
import { useIncidents } from "../context/IncidentContext";
import AIAnalysis from "./AIAnalysis";

const severityStyle = { Critical: "bg-danger/15 text-danger", High: "bg-orange-400/15 text-orange-300", Medium: "bg-warning/15 text-warning", Low: "bg-accent/15 text-accent" };
export default function IncidentList({ limit }) {
  const { incidents, updateIncident, deleteIncident } = useIncidents();
  const [filter, setFilter] = useState("All");
  const visible = incidents.filter(x => filter === "All" || x.status === filter).slice(0, limit || incidents.length);
  return (
    <div className="panel p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="font-bold">Incident reports</h2><p className="mt-1 text-xs text-muted">Review reports and manage response status</p></div>
        <select className="field w-auto text-sm" value={filter} onChange={e=>setFilter(e.target.value)}>{["All","Active","Responding","Monitoring","Resolved"].map(x=><option key={x}>{x}</option>)}</select>
      </div>
      <div className="space-y-3">
        {visible.length === 0 && <p className="py-8 text-center text-sm text-muted">No incidents match this filter.</p>}
        {visible.map(item => (
          <article key={item.id} className="rounded-xl border border-white/10 bg-[#101b2c] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${severityStyle[item.severity]}`}>{item.severity}</span><span className="text-xs text-muted">{item.id} · {item.type}</span></div>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin size={13}/>{item.location}</p>
                <p className="mt-2 text-sm leading-5 text-slate-300">{item.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <select aria-label="Update incident status" className="field w-auto text-xs" value={item.status} onChange={e=>updateIncident(item.id,{status:e.target.value})}>{["Active","Responding","Monitoring","Resolved"].map(x=><option key={x}>{x}</option>)}</select>
                <button title="Delete report" onClick={()=>deleteIncident(item.id)} className="rounded-lg border border-white/10 p-2 text-muted hover:text-danger"><Trash2 size={15}/></button>
              </div>
            </div>
            <AIAnalysis incident={item}/>
          </article>
        ))}
      </div>
    </div>
  );
}
