"use client";
import { useEffect, useState } from "react";

interface TelemetryData {
  velocity: number;
  temperature: number;
  fuel: number;
  signal: number;
  timestamp: string;
}

interface SystemData {
  id: string;
  label: string;
  status: string;
}

export default function Home() {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [systems, setSystems] = useState<SystemData[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [telemetryRes, systemsRes] = await Promise.all([
          fetch('/api/telemetry'),
          fetch('/api/systems')
        ]);
        
        if (telemetryRes.ok) {
          const telemetryData = await telemetryRes.json();
          setTelemetry(telemetryData);
        }
        
        if (systemsRes.ok) {
          const systemsData = await systemsRes.json();
          setSystems(systemsData.systems);
        }
      } catch (error) {
        console.error("Failed to fetch backend data", error);
      }
    };

    // Fetch immediately and then set interval
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto space-y-16">
      
      {/* Header Section */}
      <div className="text-center w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
          Orbital Telemetry Stream
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Real-time monitoring of deep space vessel parameters. Data is continuously streamed via the primary communication array.
        </p>
      </div>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
        <TelemetryCard title="Orbital Velocity" value={telemetry ? `${telemetry.velocity.toFixed(2)} km/h` : 'LOADING...'} color="text-blue-400" />
        <TelemetryCard title="External Temp" value={telemetry ? `${telemetry.temperature.toFixed(2)} °C` : 'LOADING...'} color="text-cyan-400" />
        <TelemetryCard title="Fuel Reserves" value={telemetry ? `${telemetry.fuel.toFixed(2)} %` : 'LOADING...'} color="text-emerald-400" />
        <TelemetryCard title="Signal Strength" value={telemetry ? `${telemetry.signal.toFixed(2)} %` : 'LOADING...'} color="text-fuchsia-400" />
      </div>

      {/* System Status Section */}
      <div className="w-full">
        <div className="bg-[#151822]/80 border border-gray-800 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between mb-8 border-b border-gray-800/50 pb-4">
            <h2 className="text-2xl font-bold text-gray-100 flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
              Core Subsystems
            </h2>
            <span className="text-sm font-mono text-gray-500">LIVE DATA FEED</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {systems.length > 0 ? (
              systems.map((system) => (
                <StatusRow key={system.id} label={system.label} status={system.status} />
              ))
            ) : (
              <p className="text-gray-500 italic">Initializing subsystem telemetry...</p>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
}

function TelemetryCard({ title, value, color }: { title: string; value: string; color: string }) {
  return (
    <div className="group relative flex flex-col items-center justify-center p-8 bg-[#151822]/60 border border-gray-800/80 rounded-2xl shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl hover:bg-[#1a1d27]/80 hover:border-gray-700 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <h3 className="text-xs md:text-sm uppercase tracking-widest text-gray-400 mb-4 font-medium">{title}</h3>
      <p className={`text-2xl md:text-4xl font-mono font-bold ${color} drop-shadow-md`}>{value}</p>
    </div>
  );
}

function StatusRow({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex justify-between items-center p-4 bg-[#0a0c10]/40 rounded-xl border border-gray-800/30 hover:border-gray-700/50 transition-colors">
      <span className="text-gray-300 font-medium">{label}</span>
      <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold tracking-wider border border-emerald-500/20 shadow-inner">
        {status}
      </span>
    </div>
  );
}
