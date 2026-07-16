"use client";

import { PricePoint } from "@/lib/useSimulation";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function PriceChart({ data, currentDayIdx }: { data: PricePoint[], currentDayIdx: number }) {
  const isSichuanSpike = currentDayIdx >= 3;
  const isTexasSpike = currentDayIdx >= 1 && currentDayIdx < 3;
  
  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 flex flex-col gap-6 relative overflow-hidden">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-sm font-sans font-semibold uppercase tracking-wider text-gray-900">Global Price Arbitration</h2>
          <p className="text-xs text-gray-500 mt-1">Spot Power Rates (¢/kWh)</p>
        </div>
        <div className="flex gap-4 text-xs font-sans flex-wrap justify-end">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-gray-600">Virginia</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full bg-primary ${isSichuanSpike ? 'animate-pulse' : ''}`}></span>
            <span className="text-gray-600">Sichuan</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span className="text-gray-600">Iceland</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full bg-red-500 ${isTexasSpike ? 'animate-pulse' : ''}`}></span>
            <span className="text-gray-600">Texas</span>
          </div>
        </div>
      </div>
      
      <div className="h-72 w-full font-mono text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis 
              dataKey="day" 
              stroke="#D1D5DB" 
              tick={{ fill: '#6B7280' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#D1D5DB" 
              tick={{ fill: '#6B7280' }}
              tickLine={false}
              axisLine={false}
              domain={[2, 20]}
              tickFormatter={(v) => `${v}¢`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', borderRadius: '8px', color: '#111827', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' }}
              itemStyle={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              labelStyle={{ color: '#6B7280', marginBottom: '4px' }}
            />
            <Line type="monotone" dataKey="virginia" name="Virginia" stroke="var(--color-secondary)" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line type="stepAfter" dataKey="sichuan" name="Sichuan" stroke="var(--color-primary)" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="iceland" name="Iceland" stroke="#8B5CF6" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="texas" name="Texas" stroke="#EF4444" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {isSichuanSpike && (
        <div className="absolute top-24 right-8 bg-blue-50 border border-primary text-primary px-3 py-1.5 rounded text-xs font-semibold shadow-sm animate-in fade-in zoom-in duration-300 z-10">
          ⚠️ Sichuan Hydro Shortage
        </div>
      )}
      {isTexasSpike && (
        <div className="absolute top-16 left-1/3 bg-red-50 border border-red-500 text-red-600 px-3 py-1.5 rounded text-xs font-semibold shadow-sm animate-in fade-in zoom-in duration-300 z-10">
          🔥 Texas Heatwave Spikes Rates
        </div>
      )}
    </div>
  );
}
