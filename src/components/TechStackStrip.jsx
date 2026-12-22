import { motion } from 'framer-motion';
import { TECH_STACK } from '../data/content.js';

export default function TechStackStrip({ content }) {
  const { techStrip } = content;

  return (
    <section className="relative overflow-hidden border-y border-slate-800/70 bg-slate-950/50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300/90">
            {techStrip.eyebrow}
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
            {techStrip.title}
          </h3>
        </motion.div>

        {/* Desktop & Mobile wrapped floating pill grid */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {TECH_STACK.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -4, scale: 1.04 }}
              className={`group inline-flex items-center gap-2.5 rounded-full border bg-gradient-to-br px-4 py-2.5 shadow-[0_12px_28px_-12px_rgba(2,6,23,0.9)] backdrop-blur-md transition-shadow hover:shadow-glow ${tool.accent}`}
            >
              <span className="h-2 w-2 rounded-full bg-current opacity-85" />
              <span className="text-sm font-bold tracking-tight text-white">{tool.name}</span>
              <span className="hidden text-[11px] font-medium opacity-75 sm:inline">
                {tool.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
