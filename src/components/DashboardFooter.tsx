import { motion } from "framer-motion";

const footerLinks = [
  { label: "Mentions legales", href: "#" },
  { label: "Confidentialite", href: "#" },
  { label: "Support", href: "#" },
  { label: "Documentation", href: "#" },
];

const socials = [
  { label: "LinkedIn", icon: "in" },
  { label: "Twitter", icon: "X" },
  { label: "Instagram", icon: "ig" },
];

export function DashboardFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative mt-16 border-t border-white/10 bg-[#070d18]/90"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0]/50 to-transparent" />
      <motion.div
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
      >
        <motion.div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-xl font-bold text-transparent">
              VoiceConcierge
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
              Assistant telephonique IA pour hotels independants. Qualifiez, resumeez, transferez — en toute simplicite.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Liens</p>
            <ul className="mt-3 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => e.preventDefault()}
                    className="text-sm text-slate-400"
                    whileHover={{ x: 4, color: "#40E0D0" }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          <motion.div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Reseaux</p>
            <div className="mt-3 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  whileHover={{ y: -4, scale: 1.1, backgroundColor: "rgba(64, 224, 208, 0.2)" }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-slate-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          <div className="rounded-2xl border border-[#FFA500]/20 bg-[#FFA500]/5 p-4">
            <p className="text-sm font-medium text-[#FFA500]">Notification active</p>
            <p className="mt-1 text-xs text-slate-400">
              Resumes envoyes par e-mail, SMS et WhatsApp a la reception.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <span>© 2026 VoiceConcierge — Demo MVP</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#40E0D0]" />
            Securise HTTPS · Donnees hebergees UE
          </span>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
