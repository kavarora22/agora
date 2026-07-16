"use client";

import { useSimulation } from "@/lib/useSimulation";
import { Server, Zap, Leaf, Wind, Droplets, Sun, Flame, Factory, MapPin } from "lucide-react";

export default function MarketplacePage() {
  const sim = useSimulation();
  
  const latestPrice = sim.prices[sim.prices.length - 1];
  
  const datacenters = [
    { name: "US-East (Virginia)", key: "virginia", carbon: 280, capacity: "12.4k Nodes", type: "Fossil/Mixed", icon: Factory, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "CN-West (Sichuan)", key: "sichuan", carbon: 112, capacity: "4.2k Nodes", type: "Hydro-Heavy", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "EU-North (Iceland)", key: "iceland", carbon: 25, capacity: "1.8k Nodes", type: "Geothermal", icon: Flame, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "US-South (Texas)", key: "texas", carbon: 180, capacity: "8.1k Nodes", type: "Wind/Solar", icon: Wind, color: "text-red-500", bg: "bg-red-50" },
    { name: "EU-Central (Frankfurt)", key: "frankfurt", carbon: 250, capacity: "9.5k Nodes", type: "Mixed", icon: Server, color: "text-gray-600", bg: "bg-gray-100" },
    { name: "APAC-East (Tokyo)", key: "tokyo", carbon: 300, capacity: "14.2k Nodes", type: "Fossil/Nuclear", icon: Server, color: "text-gray-600", bg: "bg-gray-100" },
    { name: "APAC-South (Singapore)", key: "singapore", carbon: 280, capacity: "5.5k Nodes", type: "Gas/Mixed", icon: Factory, color: "text-gray-600", bg: "bg-gray-100" },
    { name: "APAC-SE (Sydney)", key: "sydney", carbon: 120, capacity: "3.2k Nodes", type: "Solar-Heavy", icon: Sun, color: "text-yellow-500", bg: "bg-yellow-50" },
    { name: "APAC-West (Mumbai)", key: "mumbai", carbon: 450, capacity: "6.8k Nodes", type: "Coal-Heavy", icon: Factory, color: "text-slate-600", bg: "bg-slate-100" },
    { name: "SA-East (Sao Paulo)", key: "saopaulo", carbon: 150, capacity: "2.5k Nodes", type: "Hydro", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "CA-East (Montreal)", key: "montreal", carbon: 80, capacity: "4.1k Nodes", type: "Hydro", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "EU-NW (Oslo)", key: "oslo", carbon: 40, capacity: "1.2k Nodes", type: "Wind", icon: Wind, color: "text-teal-500", bg: "bg-teal-50" },
    { name: "AF-South (Cape Town)", key: "capetown", carbon: 320, capacity: "1.5k Nodes", type: "Mixed", icon: Server, color: "text-gray-600", bg: "bg-gray-100" },
    { name: "ME-Central (Dubai)", key: "dubai", carbon: 100, capacity: "3.8k Nodes", type: "Solar", icon: Sun, color: "text-yellow-500", bg: "bg-yellow-50" },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-background p-6 overflow-y-auto">
      <div className="max-w-6xl mx-auto w-full space-y-6 pb-12">
        <header className="pb-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold font-sans text-gray-900">Global Compute Marketplace</h1>
          <p className="text-sm text-gray-500 mt-1">Live spot prices, carbon intensity, and capacity across 14 supported regions.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {datacenters.map((dc) => {
            const price = latestPrice ? (latestPrice as any)[dc.key] : 0;
            
            return (
              <div key={dc.name} className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-4 relative overflow-hidden group shadow-sm hover:border-primary/50 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-md ${dc.bg}`}>
                      <dc.icon className={`w-5 h-5 ${dc.color}`} />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xl font-mono font-bold text-gray-900`}>
                      {price ? price.toFixed(2) : "0.00"}¢
                    </div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">per kWh</span>
                  </div>
                </div>

                <div>
                  <h2 className="text-sm font-bold text-gray-900 font-sans">{dc.name}</h2>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{dc.type}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-positive" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-gray-500 uppercase">Carbon</span>
                      <span className="text-xs font-mono text-gray-900 font-medium">{dc.carbon} g</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-gray-400" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-gray-500 uppercase">Capacity</span>
                      <span className="text-xs font-mono text-gray-900 font-medium">{dc.capacity}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
