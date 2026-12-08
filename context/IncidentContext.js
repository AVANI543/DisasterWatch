 "use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const IncidentContext = createContext(null);
const starterIncidents = [
  { id: "DW-1042", title: "Rising water level near riverside homes", type: "Flood", location: "Riverside Ward", severity: "High", status: "Active", description: "Residents report rapidly rising water after continuous rainfall.", createdAt: new Date().toISOString() },
  { id: "DW-1041", title: "Smoke reported near industrial area", type: "Fire", location: "Industrial Zone", severity: "Critical", status: "Responding", description: "Thick smoke visible from a warehouse area. Source not confirmed.", createdAt: new Date(Date.now()-3600000).toISOString() },
  { id: "DW-1040", title: "Minor slope movement reported", type: "Landslide", location: "Hillview Road", severity: "Medium", status: "Monitoring", description: "Small soil movement reported after rainfall. Road is currently passable.", createdAt: new Date(Date.now()-7200000).toISOString() }
];

export function IncidentProvider({ children }) {
  const [incidents, setIncidents] = useState(starterIncidents);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("disasterwatch-incidents");
      if (saved) setIncidents(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("disasterwatch-incidents", JSON.stringify(incidents));
  }, [incidents, ready]);

  const addIncident = (incident) => {
    const id = `DW-${Math.floor(1000 + Math.random() * 9000)}`;
    setIncidents(prev => [{ ...incident, id, createdAt: new Date().toISOString(), status: "Active" }, ...prev]);
  };
  const updateIncident = (id, updates) => setIncidents(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  const deleteIncident = (id) => setIncidents(prev => prev.filter(item => item.id !== id));

  const value = useMemo(() => ({ incidents, addIncident, updateIncident, deleteIncident, ready }), [incidents, ready]);
  return <IncidentContext.Provider value={value}>{children}</IncidentContext.Provider>;
}

export function useIncidents() {
  const context = useContext(IncidentContext);
  if (!context) throw new Error("useIncidents must be used inside IncidentProvider");
  return context;
}
