import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { weeklyCalls } from "../data/mockData";

export function CallsAreaChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
      >
        <motion.div>
          <h3 className="text-lg font-semibold text-white">Volume d appels</h3>
          <p className="text-sm text-slate-400">7 derniers jours — resolus vs total</p>
        </motion.div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-2 text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#00BFFF]" />
            Total
          </span>
          <span className="flex items-center gap-2 text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#40E0D0]" />
            Resolus IA
          </span>
        </div>
      </motion.div>
      <motion.div
        className="h-52 sm:h-64"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyCalls} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00BFFF" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#00BFFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradResolu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#40E0D0" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#40E0D0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="jour" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(64, 224, 208, 0.3)",
                borderRadius: "12px",
                color: "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="appels"
              stroke="#00BFFF"
              strokeWidth={2.5}
              fill="url(#gradTotal)"
              animationDuration={1200}
            />
            <Area
              type="monotone"
              dataKey="resolus"
              stroke="#40E0D0"
              strokeWidth={2.5}
              fill="url(#gradResolu)"
              animationDuration={1400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
