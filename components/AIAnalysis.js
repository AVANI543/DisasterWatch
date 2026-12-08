 "use client";
import { useState } from "react";
import { BrainCircuit, Loader2, Sparkles } from "lucide-react";

export default function AIAnalysis({ incident }) {
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyze() {
    setLoading(true); setError(""); setAnalysis("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: incident.description, location: incident.location, type: incident.type })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not analyse this report.");
      setAnalysis(data.analysis);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="mt-3 rounded-xl border border-accent/20 bg-accent/[.06] p-3">
      <button onClick={analyze} disabled={loading} className="flex items-center gap-2 text-sm font-semibold text-accent disabled:opacity-60">
        {loading ? <Loader2 size={16} className="animate-spin"/> : <BrainCircuit size={16}/>}
        {loading ? "Analysing report..." : "Run AI risk assessment"}
        {!loading && <Sparkles size={14}/>}
      </button>
      {error && <p className="mt-2 text-xs text-danger">{error}</p>}
      {analysis && <div className="mt-3 whitespace-pre-wrap border-t border-accent/15 pt-3 text-sm leading-6 text-slate-200">{analysis}</div>}
    </div>
  );
}
