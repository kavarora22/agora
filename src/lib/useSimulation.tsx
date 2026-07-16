"use client";

import { useState, useCallback, useRef, createContext, useContext, ReactNode } from 'react';

export type Job = {
  id: string;
  source: string;
  destination: string;
  priceLocked: number;
  carbon: number;
  status: 'Routing' | 'Matched' | 'Complete';
  rerouted?: boolean;
};

export type LedgerEntry = {
  id: string;
  type: 'Published' | 'Recorded' | 'Matched' | 'Alert';
  timestamp: string;
  details: string;
};

export type PricePoint = {
  day: string;
  virginia: number;
  sichuan: number;
  iceland: number;
  texas: number;
  frankfurt: number;
  tokyo: number;
  singapore: number;
  sydney: number;
  mumbai: number;
  saopaulo: number;
  montreal: number;
  oslo: number;
  capetown: number;
  dubai: number;
};

export type SimulationStats = {
  totalSaved: number;
  co2Avoided: number;
  activeJobs: number;
  avgLatency: number;
};

const INITIAL_STATS: SimulationStats = {
  totalSaved: 0,
  co2Avoided: 0,
  activeJobs: 114,
  avgLatency: 82,
};

const BASE_PRICES: PricePoint[] = [
  { day: 'Mon', virginia: 9.35, sichuan: 5.60, iceland: 6.80, texas: 4.50, frankfurt: 11.20, tokyo: 14.50, singapore: 9.80, sydney: 5.10, mumbai: 4.10, saopaulo: 5.80, montreal: 7.10, oslo: 6.40, capetown: 8.20, dubai: 5.40 },
  { day: 'Tue', virginia: 9.38, sichuan: 5.62, iceland: 6.81, texas: 18.50, frankfurt: 11.15, tokyo: 14.45, singapore: 9.85, sydney: 4.90, mumbai: 4.15, saopaulo: 5.85, montreal: 7.15, oslo: 6.45, capetown: 8.15, dubai: 5.35 },
  { day: 'Wed', virginia: 9.34, sichuan: 5.58, iceland: 6.79, texas: 4.80, frankfurt: 11.25, tokyo: 14.55, singapore: 9.75, sydney: 5.20, mumbai: 4.05, saopaulo: 5.75, montreal: 7.05, oslo: 6.35, capetown: 8.25, dubai: 5.45 },
  { day: 'Thu', virginia: 9.42, sichuan: 14.85, iceland: 6.82, texas: 4.60, frankfurt: 11.10, tokyo: 14.40, singapore: 9.90, sydney: 5.00, mumbai: 4.20, saopaulo: 5.90, montreal: 7.20, oslo: 6.50, capetown: 8.10, dubai: 5.30 },
  { day: 'Fri', virginia: 9.36, sichuan: 5.70, iceland: 6.80, texas: 4.70, frankfurt: 11.30, tokyo: 14.60, singapore: 9.70, sydney: 5.30, mumbai: 4.00, saopaulo: 5.70, montreal: 7.00, oslo: 6.30, capetown: 8.30, dubai: 5.50 },
  { day: 'Sat', virginia: 9.32, sichuan: 5.65, iceland: 6.78, texas: 4.40, frankfurt: 11.05, tokyo: 14.35, singapore: 9.95, sydney: 4.80, mumbai: 4.25, saopaulo: 5.95, montreal: 7.25, oslo: 6.55, capetown: 8.05, dubai: 5.25 },
  { day: 'Sun', virginia: 9.35, sichuan: 5.61, iceland: 6.81, texas: 4.55, frankfurt: 11.20, tokyo: 14.50, singapore: 9.80, sydney: 5.15, mumbai: 4.10, saopaulo: 5.80, montreal: 7.10, oslo: 6.40, capetown: 8.20, dubai: 5.40 },
];

const REGION_INFO = [
  { name: 'US-East (Virginia)', key: 'virginia', carbon: 280 },
  { name: 'CN-West (Sichuan)', key: 'sichuan', carbon: 112 },
  { name: 'EU-North (Iceland)', key: 'iceland', carbon: 25 }, 
  { name: 'US-South (Texas)', key: 'texas', carbon: 180 },
  { name: 'EU-Central (Frankfurt)', key: 'frankfurt', carbon: 250 },
  { name: 'APAC-East (Tokyo)', key: 'tokyo', carbon: 300 },
  { name: 'APAC-South (Singapore)', key: 'singapore', carbon: 280 },
  { name: 'APAC-SE (Sydney)', key: 'sydney', carbon: 120 },
  { name: 'APAC-West (Mumbai)', key: 'mumbai', carbon: 450 },
  { name: 'SA-East (Sao Paulo)', key: 'saopaulo', carbon: 150 },
  { name: 'CA-East (Montreal)', key: 'montreal', carbon: 80 },
  { name: 'EU-NW (Oslo)', key: 'oslo', carbon: 40 },
  { name: 'AF-South (Cape Town)', key: 'capetown', carbon: 320 },
  { name: 'ME-Central (Dubai)', key: 'dubai', carbon: 100 },
];

const getRegionData = (dayIdx: number, regionName: string) => {
  const p = BASE_PRICES[dayIdx];
  const info = REGION_INFO.find(r => r.name === regionName);
  if (info) {
    return { price: p[info.key as keyof PricePoint] as number, carbon: info.carbon };
  }
  return { price: 9.99, carbon: 300 };
};

const getBestRegion = (dayIdx: number) => {
  const p = BASE_PRICES[dayIdx];
  let minPrice = Infinity;
  let bestRegion = REGION_INFO[0];
  
  for (const r of REGION_INFO) {
    const price = p[r.key as keyof PricePoint] as number;
    if (price < minPrice) {
      minPrice = price;
      bestRegion = r;
    }
  }
  
  return { name: bestRegion.name, price: minPrice, carbon: bestRegion.carbon };
};

const SOURCES = ['APAC-1', 'EU-West', 'US-East', 'SA-East', 'ME-1', 'AF-1'];

const generateId = () => Math.random().toString(36).substring(2, 10).toUpperCase();

type SimulationContextType = {
  isRunning: boolean;
  currentDayIdx: number;
  prices: PricePoint[];
  jobs: Job[];
  ledger: LedgerEntry[];
  stats: SimulationStats;
  startSimulation: () => void;
};

const SimulationContext = createContext<SimulationContextType | null>(null);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentDayIdx, setCurrentDayIdx] = useState(0);
  const [prices, setPrices] = useState<PricePoint[]>([BASE_PRICES[0]]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [stats, setStats] = useState<SimulationStats>(INITIAL_STATS);

  const animationRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const lastUpdateRef = useRef<number>(0);
  const currentDayRef = useRef<number>(0);

  const DURATION_MS = 12000;
  const DAYS = BASE_PRICES.length;
  
  const startSimulation = useCallback(() => {
    setIsRunning(true);
    setCurrentDayIdx(0);
    currentDayRef.current = 0;
    setPrices([BASE_PRICES[0]]);
    setJobs([]);
    setLedger([]);
    setStats(INITIAL_STATS);
    
    startTimeRef.current = performance.now();
    lastUpdateRef.current = performance.now();
    
    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      
      const currentDay = Math.min(Math.floor(progress * DAYS), DAYS - 1);
      
      if (now - lastUpdateRef.current > 100) {
        lastUpdateRef.current = now;
        
        if (currentDay > currentDayRef.current) {
          if (currentDay === 1) {
            setLedger(prev => [{ id: '0x' + generateId() + generateId(), type: 'Alert' as const, timestamp: new Date().toISOString(), details: 'WARNING: EXTREME HEATWAVE IN US-SOUTH. GRID CURTAILMENT EXPECTED.' }, ...prev].slice(0, 40));
          } else if (currentDay === 3) {
            setLedger(prev => [{ id: '0x' + generateId() + generateId(), type: 'Alert' as const, timestamp: new Date().toISOString(), details: 'WARNING: DROUGHT IMPACTING HYDRO CAPACITY IN CN-WEST. SPOT PRICES SURGING.' }, ...prev].slice(0, 40));
          }
        }
        
        currentDayRef.current = currentDay;
        setCurrentDayIdx(currentDay);
        setPrices(BASE_PRICES.slice(0, currentDay + 1));
        
        const bestRegion = getBestRegion(currentDay);
        
        if (Math.random() > 0.1) {
          const source = SOURCES[Math.floor(Math.random() * SOURCES.length)];
          const newJob: Job = {
            id: generateId(),
            source,
            destination: bestRegion.name,
            priceLocked: bestRegion.price,
            carbon: bestRegion.carbon,
            status: 'Routing',
          };
          
          setJobs(prev => {
            const updated = [newJob, ...prev].slice(0, 15);
            return updated.map(j => {
              if (j.status !== 'Complete') {
                const currentData = getRegionData(currentDay, j.destination);
                if (currentData.price > bestRegion.price * 1.3) {
                  return { 
                    ...j, 
                    destination: bestRegion.name, 
                    priceLocked: bestRegion.price, 
                    carbon: bestRegion.carbon, 
                    rerouted: true 
                  };
                }
              }
              if (j.status === 'Routing' && Math.random() > 0.4) {
                return { ...j, status: 'Matched' };
              }
              return j;
            });
          });
        }
        
        const isSpiking = (currentDay === 1 || currentDay === 3);
        setStats(prev => ({
          totalSaved: prev.totalSaved + (isSpiking ? 0.3 : 1.2 * (Math.random() * 5 + 1)),
          co2Avoided: prev.co2Avoided + (bestRegion.carbon < 100 ? 3.5 : 1.0),
          activeJobs: 100 + Math.floor(Math.random() * 45),
          avgLatency: isSpiking ? 95 + Math.floor(Math.random() * 20) : 52 + Math.floor(Math.random() * 15),
        }));
        
        if (Math.random() > 0.2) {
          const types: LedgerEntry['type'][] = ['Published', 'Recorded', 'Matched'];
          const type = types[Math.floor(Math.random() * types.length)];
          const details = type === 'Matched' 
            ? `ARBITRAGE: MATCHED 1024x H100 via ${bestRegion.name} @ ${bestRegion.price.toFixed(2)}¢` 
            : `JOB ${type.toUpperCase()} FROM ${SOURCES[Math.floor(Math.random() * SOURCES.length)]}`;

          const newEntry: LedgerEntry = {
            id: '0x' + generateId() + generateId(),
            type,
            timestamp: new Date().toISOString(),
            details,
          };
          setLedger(prev => [newEntry, ...prev].slice(0, 40));
        }
      }
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setIsRunning(false);
      }
    };
    
    animationRef.current = requestAnimationFrame(tick);
  }, [DURATION_MS, DAYS]);

  return (
    <SimulationContext.Provider value={{
      isRunning,
      currentDayIdx,
      prices,
      jobs,
      ledger,
      stats,
      startSimulation
    }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
