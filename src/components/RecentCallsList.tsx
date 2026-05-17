import { motion, AnimatePresence } from "framer-motion";
import type { CallRecord, CallStatus } from "../data/mockData";

interface RecentCallsListProps {
  calls: CallRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const statusStyles: Record<CallStatus, string> = {
  traite: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  transfere: "bg-[#FFA500]/20 text-orange-300 border-[#FFA500]/30",
  en_cours: "bg-[#00BFFF]/20 text-sky-300 border-[#00BFFF]/30",
  manque: "bg-red-500/20 text-red-300 border-red-500/30",
};

const statusLabels: Record<CallStatus, string> = {
  traite: "Traite",
  transfere: "Transfere",
  en_cours: "En cours",
  manque: "Manque",
};

export function RecentCallsList({ calls, selectedId, onSelect }: RecentCallsListProps) {
  return (
    <motion.div
      layout
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Historique recent</h3>
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live
        </motion.span>
      </div>
      <ul className="space-y-2">
        <AnimatePresence mode="popLayout">
          {calls.map((call, index) => (
            <motion.li
              key={call.id}
              layout
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ delay: index * 0.05 }}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(call.id)}
                whileHover={{ scale: 1.01, x: 4 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full rounded-xl border p-3 text-left transition-all ${
                  selectedId === call.id
                    ? "border-[#40E0D0]/50 bg-[#40E0D0]/10 shadow-[0_0_30px_-5px_rgba(64,224,208,0.3)]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/5"
                }`}
              >
                <motion.div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-white">{call.caller}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{call.scenario}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-slate-400">{call.time}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusStyles[call.status]}`}
                    >
                      {statusLabels[call.status]}
                    </span>
                  </div>
                </motion.div>
                <div className="mt-2 flex gap-2 text-[10px] text-slate-500">
                  <span>{call.duration}</span>
                  <span>·</span>
                  <span>{call.language}</span>
                </div>
              </motion.button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
