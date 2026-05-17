import { motion } from "framer-motion";
import type { CallRecord } from "../data/mockData";

interface CallSummaryPanelProps {
  call: CallRecord | undefined;
}

const sentimentColors = {
  positif: "from-emerald-500/30 to-emerald-600/10 text-emerald-300",
  neutre: "from-slate-500/30 to-slate-600/10 text-slate-300",
  urgent: "from-orange-500/30 to-red-600/10 text-orange-300",
};

export function CallSummaryPanel({ call }: CallSummaryPanelProps) {
  if (!call) {
    return (
      <div className="flex h-full min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-white/10 p-6 text-center text-slate-500">
        Selectionnez un appel pour voir le resume IA
      </div>
    );
  }

  return (
    <motion.div
      key={call.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-[#40E0D0]/20 bg-gradient-to-br from-[#0f172a]/90 to-[#1e293b]/80 p-5 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#40E0D0]/15 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#00BFFF]/20 px-2.5 py-1 text-xs font-semibold text-sky-200">
            Resume IA
          </span>
          <span
            className={`rounded-lg bg-gradient-to-r px-2.5 py-1 text-xs font-semibold ${sentimentColors[call.sentiment]}`}
          >
            {call.sentiment === "positif"
              ? "Sentiment positif"
              : call.sentiment === "urgent"
                ? "Priorite haute"
                : "Neutre"}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white">{call.scenario}</h3>
        <p className="mt-1 text-sm text-slate-400">
          {call.caller} · {call.time} · {call.duration}
        </p>
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-5 border-l-2 border-[#40E0D0] pl-4 text-sm leading-relaxed text-slate-200 sm:text-base"
        >
          {call.summary}
        </motion.blockquote>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Notifier reception", "Rappeler client", "Archiver"].map((action, i) => (
            <motion.span
              key={action}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(64, 224, 208, 0.2)" }}
              className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
            >
              {action}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
