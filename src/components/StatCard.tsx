import { motion } from "framer-motion";
import type { StatItem } from "../data/mockData";

interface StatCardProps {
  stat: StatItem;
  index: number;
  icon: React.ReactNode;
}

export function StatCard({ stat, index, icon }: StatCardProps) {
  const trendColor =
    stat.trend === "up"
      ? "text-emerald-400"
      : stat.trend === "down"
        ? "text-orange-400"
        : "text-slate-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-shadow hover:shadow-[0_20px_60px_-15px_rgba(64,224,208,0.35)]"
    >
      <motion.div
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#40E0D0]/10 blur-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#40E0D0]/30 to-[#00BFFF]/20 text-[#40E0D0]"
        whileHover={{ rotate: 8, scale: 1.1 }}
      >
        {icon}
      </motion.div>
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {stat.label}
      </p>
      <p className="mt-1 text-3xl font-bold text-white">{stat.value}</p>
      <p className={`mt-2 text-sm font-semibold ${trendColor}`}>{stat.change}</p>
    </motion.div>
  );
}
