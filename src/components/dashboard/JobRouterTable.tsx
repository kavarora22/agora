import { Job } from "@/lib/useSimulation";
import { ArrowRight, CheckCircle2, RotateCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function JobRouterTable({ jobs }: { jobs: Job[] }) {
  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-lg flex flex-col h-80 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50/80">
        <h2 className="text-sm font-sans font-semibold uppercase tracking-wider text-gray-900">Live Job Router</h2>
      </div>
      
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-[10px] uppercase text-gray-500 bg-white sticky top-0 border-b border-gray-100 z-10">
            <tr>
              <th className="px-4 py-3 font-semibold">Job ID</th>
              <th className="px-4 py-3 font-semibold">Route</th>
              <th className="px-4 py-3 font-semibold text-right">Price</th>
              <th className="px-4 py-3 font-semibold text-right">Carbon</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs divide-y divide-gray-100 relative">
            <AnimatePresence initial={false}>
              {jobs.map((job) => (
                <motion.tr 
                  key={job.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0, backgroundColor: job.rerouted ? '#EFF6FF' : 'transparent' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="group hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-gray-600 font-medium">{job.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{job.source}</span>
                      <ArrowRight className="w-3 h-3 text-gray-400" />
                      <span className={job.rerouted ? 'text-primary font-bold' : 'text-gray-900 font-medium'}>
                        {job.destination}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900">{job.priceLocked.toFixed(2)}¢</td>
                  <td className="px-4 py-3 text-right text-gray-600">{job.carbon}g</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {job.status === 'Routing' && <RotateCw className="w-3 h-3 text-primary animate-spin" />}
                      {job.status === 'Matched' && <CheckCircle2 className="w-3 h-3 text-positive" />}
                      <span className={`
                        font-sans font-medium
                        ${job.status === 'Routing' ? 'text-primary' : 'text-positive'}
                        ${job.rerouted ? 'text-primary font-bold' : ''}
                      `}>
                        {job.rerouted ? 'REROUTED' : job.status.toUpperCase()}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        
        {jobs.length === 0 && (
          <div className="flex-1 flex items-center justify-center h-full text-gray-400 font-sans text-sm font-medium pt-10">
            Waiting for network jobs...
          </div>
        )}
      </div>
    </div>
  );
}
