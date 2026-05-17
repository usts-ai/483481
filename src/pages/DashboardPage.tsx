import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardHeader } from "../components/DashboardHeader";
import { DashboardFooter } from "../components/DashboardFooter";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { StatCard } from "../components/StatCard";
import { CallsAreaChart } from "../components/CallsAreaChart";
import { ScenarioDonut } from "../components/ScenarioDonut";
import { RecentCallsList } from "../components/RecentCallsList";
import { CallSummaryPanel } from "../components/CallSummaryPanel";
import { LiveAssistantGauge } from "../components/LiveAssistantGauge";
import { ConfigPreview } from "../components/ConfigPreview";
import { stats, recentCalls, hotelInfo } from "../data/mockData";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80";

function IconPhone() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function IconTransfer() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  );
}

const statIcons = [<IconPhone key="p" />, <IconCheck key="c" />, <IconClock key="t" />, <IconTransfer key="x" />];

export function DashboardPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [selectedCallId, setSelectedCallId] = useState(recentCalls[0]?.id ?? "");

  const selectedCall = recentCalls.find((c) => c.id === selectedCallId);

  return (
    <motion.div
      className="min-h-screen bg-[#070d18] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#40E0D0]/10 blur-[100px]"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-[#00BFFF]/10 blur-[90px]"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#FFA500]/8 blur-[80px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <DashboardHeader onMenuToggle={() => setMenuOpen((o) => !o)} menuOpen={menuOpen} />

      <main className="relative mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex gap-8 lg:pt-6">
          <DashboardSidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            mobileOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
          />

          <div className="min-w-0 flex-1">
            <section className="relative mb-8 overflow-hidden rounded-3xl border border-white/10">
              <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${HERO_IMAGE})` }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2 }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070d18]/95 via-[#0a1628]/85 to-[#070d18]/70" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[#070d18] via-transparent to-transparent"
                style={{ opacity: 0.9 }}
              />
              <div className="relative px-5 py-10 sm:px-10 sm:py-14">
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block rounded-full border border-[#40E0D0]/40 bg-[#40E0D0]/10 px-3 py-1 text-xs font-semibold text-[#40E0D0]"
                >
                  {hotelInfo.plan}
                </motion.span>
                <motion.h1
                  className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <motion.span
                    className="bg-gradient-to-r from-white via-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent"
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    style={{ backgroundSize: "200% auto" }}
                  >
                    Reception intelligente
                  </motion.span>
                  <br />
                  <span className="text-white">pour {hotelInfo.name}</span>
                </motion.h1>
                <motion.p
                  className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Votre assistant vocal qualifie chaque appel, genere des resumes clairs et alerte l equipe en temps reel.
                </motion.p>
                <motion.div
                  className="mt-6 flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {["47 appels", "89% resolus", "6 transferts"].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-md sm:text-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </motion.div>
              </div>
            </section>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                {(activeSection === "overview" || activeSection === "analytics") && (
                  <>
                    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                      {stats.map((stat, i) => (
                        <StatCard key={stat.label} stat={stat} index={i} icon={statIcons[i]} />
                      ))}
                    </div>
                    <motion.div className="mb-6">
                      <LiveAssistantGauge />
                    </motion.div>
                  </>
                )}

                {(activeSection === "overview" || activeSection === "analytics") && (
                  <motion.div
                    layout
                    className="mb-8 grid gap-6 lg:grid-cols-5"
                  >
                    <div className="lg:col-span-3">
                      <CallsAreaChart />
                    </div>
                    <motion.div className="lg:col-span-2">
                      <ScenarioDonut />
                    </motion.div>
                  </motion.div>
                )}

                {(activeSection === "overview" || activeSection === "calls") && (
                  <motion.div layout className="mb-8 grid gap-6 lg:grid-cols-2">
                    <RecentCallsList
                      calls={recentCalls}
                      selectedId={selectedCallId}
                      onSelect={setSelectedCallId}
                    />
                    <CallSummaryPanel call={selectedCall} />
                  </motion.div>
                )}

                {activeSection === "config" && (
                  <motion.div className="mb-8">
                    <h2 className="mb-4 text-xl font-bold text-white">Configuration rapide</h2>
                    <p className="mb-6 text-sm text-slate-400">
                      Parametres actifs pour cet etablissement — demo visuelle sans edition.
                    </p>
                    <ConfigPreview />
                    <motion.div
                      className="mt-6 overflow-hidden rounded-2xl border border-white/10"
                      whileHover={{ scale: 1.01 }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80"
                        alt="Reception hotel"
                        className="h-48 w-full object-cover sm:h-56"
                        loading="lazy"
                      />
                    </motion.div>
                  </motion.div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      <DashboardFooter />
    </motion.div>
  );
}
