import { motion, AnimatePresence } from "framer-motion";
import { navSections } from "../data/mockData";

interface DashboardSidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({
  activeSection,
  onSectionChange,
  mobileOpen,
  onClose,
}: DashboardSidebarProps) {
  const content = (
    <nav className="flex flex-col gap-1 p-4 lg:p-0">
      {navSections.map((section, i) => (
        <motion.button
          key={section.id}
          type="button"
          onClick={() => {
            onSectionChange(section.id);
            onClose();
          }}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ x: 4 }}
          className={`relative rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
            activeSection === section.id
              ? "bg-[#40E0D0]/15 text-[#40E0D0]"
              : "text-slate-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          {activeSection === section.id && (
            <motion.span
              layoutId="sidebarActive"
              className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r bg-[#40E0D0]"
            />
          )}
          {section.label}
        </motion.button>
      ))}
    </nav>
  );

  return (
    <>
      <aside className="hidden w-52 shrink-0 lg:block">{content}</aside>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed left-0 top-0 z-50 h-full w-64 border-r border-white/10 bg-[#0a1628] pt-20 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
