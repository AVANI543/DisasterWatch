 "use client";
import { useState } from "react";
import { useIncidents } from "../context/IncidentContext";
import { Plus, X } from "lucide-react";

const initial = { title: "", type: "Flood", location: "", severity: "Medium", description: "" };
export default function IncidentForm({ onClose }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const { addIncident } = useIncidents();
  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) {
      setError("Please complete the title, location and description."); return;
    }
    addIncident(form);
    onClose();
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <form onSubmit={submit} className="panel w-full max-w-xl p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-accent">New report</p><h2 className="mt-1 text-xl font-bold">Report an incident</h2></div>
          <button type="button" onClick={onClose} className="btn-secondary"><X size={18}/></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-muted sm:col-span-2">Incident title<input className="field mt-1" name="title" value={form.title} onChange={change} placeholder="e.g. Water level rising near homes"/></label>
          <label className="text-sm text-muted">Disaster type<select className="field mt-1" name="type" value={form.type} onChange={change}>{["Flood","Fire","Earthquake","Landslide","Cyclone","Storm","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="text-sm text-muted">Initial severity<select className="field mt-1" name="severity" value={form.severity} onChange={change}>{["Low","Medium","High","Critical"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="text-sm text-muted sm:col-span-2">Location<input className="field mt-1" name="location" value={form.location} onChange={change} placeholder="Area, town or landmark"/></label>
          <label className="text-sm text-muted sm:col-span-2">What happened?<textarea className="field mt-1 min-h-24" name="description" value={form.description} onChange={change} placeholder="Describe what has been observed..."/></label>
        </div>
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
        <div className="mt-5 flex justify-end gap-2"><button type="button" className="btn-secondary" onClick={onClose}>Cancel</button><button className="btn-primary flex items-center gap-2"><Plus size={16}/> Add incident</button></div>
      </form>
    </div>
  );
}
