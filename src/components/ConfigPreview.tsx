import { motion } from "framer-motion";

const configItems = [
  { title: "Horaires assistant", value: "24h/24 — transfert humain 7h-23h", color: "#40E0D0" },
  { title: "Langues actives", value: "Francais, Anglais (beta)", color: "#00BFFF" },
  { title: "Regle transfert", value: "Reclamation + demande groupe", color: "#FFA500" },
  { title: "Notifications", value: "E-mail + SMS + WhatsApp", color: "#DEB887" },
];

export function ConfigPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-3 sm:grid-cols-2"
    >
      {configItems.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -4, borderColor: `${item.color}66` }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
          style={{ borderLeftWidth: 3, borderLeftColor: item.color }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{item.title}</p>
          <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
