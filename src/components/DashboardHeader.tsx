import { motion } from "framer-motion";
import { hotelInfo } from "../data/mockData";

interface DashboardHeaderProps {
  onMenuToggle: () => void;
  menuOpen: boolean;
}

export function DashboardHeader({ onMenuToggle, menuOpen }: DashboardHeaderProps) {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0a1628]/80 backdrop-blur-2xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            onClick={onMenuToggle}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 lg:hidden"
            whileTap={{ scale: 0.95 }}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 rounded bg-[#40E0D0]"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 rounded bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 rounded bg-[#40E0D0]"
            />
          </motion.button>
          <motion.div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] text-lg font-black text-[#0a1628]"
            whileHover={{ rotate: [-2, 2, 0], scale: 1.05 }}
          >
            IA
          </motion.div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white">{hotelInfo.name}</p>
            <p className="text-xs text-slate-400">{hotelInfo.location}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {["Tableau de bord", "Appels", "FAQ", "Reglages"].map((item) => (
            <motion.a
              key={item}
              href="#"
              className="relative px-3 py-2 text-sm text-slate-300"
              whileHover={{ color: "#40E0D0" }}
              onClick={(e) => e.preventDefault()}
            >
              {item}
              <motion.span
                className="absolute bottom-0 left-3 right-3 h-0.5 origin-left rounded bg-[#40E0D0]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.div
            className="hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 sm:flex"
            animate={{ boxShadow: ["0 0 0 0 rgba(64,224,208,0)", "0 0 20px 0 rgba(64,224,208,0.2)", "0 0 0 0 rgba(64,224,208,0)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-emerald-300">En ligne</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#DEB887] to-[#FFA500] text-xs font-bold text-[#0a1628]"
          >
            RP
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
