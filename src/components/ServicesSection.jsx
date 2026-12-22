import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Globe,
  LayoutDashboard,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import TiltCard3D from './TiltCard3D.jsx';
import { CONTACT } from '../data/content.js';

const ICON_MAP = {
  Globe,
  LayoutDashboard,
  Bot,
  Workflow,
  Sparkles,
  Smartphone,
};

export default function ServicesSection({ content }) {
  const { services } = content;

  return (
    <section id="services" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300">
            {services.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {services.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Globe;
            const waText = encodeURIComponent(
              `Hi Naveenkumar, I'd like to enquire about "${item.title}" with SD AI Studio.`
            );

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <TiltCard3D
                  maxTilt={7}
                  glowColor="rgba(99, 102, 241, 0.2)"
                  className={`group flex h-full flex-col rounded-2xl glass-panel p-6 shadow-card-3d transition-colors duration-300 ${item.borderHover}`}
                >
                  {/* Subtle top-corner gradient wash */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl bg-gradient-to-b ${item.accent} opacity-65`}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${item.iconColor} shadow-inner`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    {item.isCore && (
                      <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-200">
                        {services.coreBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="relative z-10 mt-5 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-slate-300/90">
                    {item.description}
                  </p>

                  <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="relative z-10 mt-6 border-t border-slate-800/80 pt-4">
                    <a
                      href={`${CONTACT.whatsappUrl}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 transition-colors group-hover:text-cyan-300"
                    >
                      <span>{services.cta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
