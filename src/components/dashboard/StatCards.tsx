import { SimulationStats } from "@/lib/useSimulation";
import { DollarSign, Leaf, Activity, Zap } from "lucide-react";

export function StatCards({ stats }: { stats: SimulationStats }) {
  const cards = [
    {
      label: "Total Saved",
      value: `$${stats.totalSaved.toFixed(2)}`,
      icon: DollarSign,
      color: "text-positive",
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "CO₂ Avoided",
      value: `${stats.co2Avoided.toFixed(1)} kg`,
      icon: Leaf,
      color: "text-positive",
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Active Jobs",
      value: stats.activeJobs.toString(),
      icon: Activity,
      color: "text-primary",
      bg: "bg-blue-50 text-blue-600",
    },
    {
      label: "Avg Latency",
      value: `${stats.avgLatency} ms`,
      icon: Zap,
      color: "text-gray-900",
      bg: "bg-gray-100 text-gray-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div 
          key={card.label}
          className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-gray-300 transition-colors shadow-sm"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-gray-500">
              {card.label}
            </span>
            <div className={`p-2 rounded ${card.bg}`}>
              <card.icon className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-3xl font-mono font-medium tracking-tight ${card.color}`}>
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
}

