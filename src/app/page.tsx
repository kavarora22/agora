"use client";

import { useSimulation } from "@/lib/useSimulation";
import { Play, Hexagon } from "lucide-react";
import { StatCards } from "@/components/dashboard/StatCards";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { JobRouterTable } from "@/components/dashboard/JobRouterTable";
import { LedgerFeed } from "@/components/dashboard/LedgerFeed";

export default function Dashboard() {
  const sim = useSimulation();

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* Top Header */}
      <header className="h-16 shrink-0 border-b border-gray-200 bg-surface flex items-center justify-between px-6 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center shadow-sm">
            <Hexagon className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-sans font-bold text-lg leading-tight tracking-wide text-gray-900">AGORA</h1>
            <span className="text-[10px] uppercase text-gray-500 tracking-wider font-medium">Neutral Compute Exchange</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
            <div className="relative flex h-2 w-2">
              {sim.isRunning && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-positive opacity-75"></span>}
              <span className={`relative inline-flex rounded-full h-2 w-2 ${sim.isRunning ? 'bg-positive' : 'bg-gray-400'}`}></span>
            </div>
            <span className="text-xs font-sans font-semibold tracking-widest text-gray-600">LIVE</span>
          </div>
          
          <button 
            onClick={sim.startSimulation}
            disabled={sim.isRunning}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white shadow-md px-5 py-2.5 rounded-lg font-sans text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4 fill-current" />
            {sim.isRunning ? "Simulating..." : "Run Week Simulation"}
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <StatCards stats={sim.stats} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <PriceChart data={sim.prices} currentDayIdx={sim.currentDayIdx} />
              <JobRouterTable jobs={sim.jobs} />
            </div>
            
            <div className="lg:col-span-1">
              <LedgerFeed entries={sim.ledger} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
