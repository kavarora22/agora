import { LedgerEntry } from "@/lib/useSimulation";
import { motion, AnimatePresence } from "framer-motion";

export function LedgerFeed({ entries }: { entries: LedgerEntry[] }) {
  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-lg flex flex-col h-full min-h-[500px]">
      <div className="p-4 border-b border-gray-200 bg-gray-50/80">
        <h2 className="text-sm font-sans font-semibold uppercase tracking-wider text-gray-900">Neutral Ledger Feed</h2>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 overflow-y-auto p-4 space-y-3">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.div
                key={entry.id + entry.timestamp}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`font-mono text-xs leading-tight border-l-2 pl-3 flex flex-col gap-1 ${entry.type === 'Alert' ? 'border-red-500 bg-red-50/50 -ml-2 pl-5 py-2 rounded-r-md' : 'border-gray-200'}`}
              >
                <div className="flex justify-between text-gray-400 text-[10px]">
                  <span>{entry.timestamp.split('T')[1].substring(0, 12)}</span>
                  <span>{entry.id}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className={`font-semibold shrink-0
                    ${entry.type === 'Published' ? 'text-gray-500' : ''}
                    ${entry.type === 'Recorded' ? 'text-gray-500' : ''}
                    ${entry.type === 'Matched' ? 'text-primary' : ''}
                    ${entry.type === 'Alert' ? 'text-red-500' : ''}
                  `}>
                    [{entry.type.toUpperCase()}]
                  </span>
                  <span className={`
                    ${entry.details.includes('REROUTE') ? 'text-primary font-bold' : ''}
                    ${entry.type === 'Alert' ? 'text-red-600 font-bold' : 'text-gray-700'}
                  `}>
                    {entry.details}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {entries.length === 0 && (
            <div className="h-full flex items-center justify-center text-gray-400 font-sans text-sm font-medium">
              Awaiting network events...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
