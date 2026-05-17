import { motion } from "framer-motion";
import { liveMetrics } from "../data/mockData";

export function LiveAssistantGauge() {
  const pct = Math.round((liveMetrics.satisfaction / 5) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.25 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#40E0D0]/10 via-transparent to-[#FFA500]/10 p-5 backdrop-blur-xl"
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <motion.p
            className="text-xs font-semibold uppercase tracking-widest text-[#40E0D0]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            Assistant vocal actif
          </motion.p>
          <p className="mt-1 text-2xl font-bold text-white">Concierge IA</p>
          <p className="text-sm text-slate-400">
            {liveMetrics.callsPerHour} appels / heure · file {liveMetrics.queueLength}
          </p>
        </div>
        <div className="relative h-28 w-28">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#gaugeGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${pct * 2.64} 264`}
              initial={{ strokeDasharray: "0 264" }}
              animate={{ strokeDasharray: `${pct * 2.64} 264` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#40E0D0" />
                <stop offset="100%" stopColor="#FFA500" />
              </linearGradient>
            </defs>
          </svg>
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
          >
            <span className="text-2xl font-bold text-white">{liveMetrics.satisfaction}</span>
            <span className="text-[10px] text-slate-400">/ 5</span>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </motion.div>
      <p className="mt-2 text-center text-xs text-slate-400 sm:text-left">
        Satisfaction clients — objectif 4.5
      </p>
    </motion.div>
  );
}
