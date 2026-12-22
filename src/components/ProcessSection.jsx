import { motion } from 'framer-motion';
import { PhoneCall, Rocket, Sparkles } from 'lucide-react';
import TiltCard3D from './TiltCard3D.jsx';

const STEP_ICONS = [PhoneCall, Sparkles, Rocket];

export default function ProcessSection({ content }) {
  const { process } = content;

  return (
    <section id="process" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
            {process.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {process.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {process.subtitle}
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Connecting glowing line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-14 hidden h-[2px] bg-gradient-to-r from-indigo-500/20 via-cyan-400/60 to-violet-500/20 lg:block"
          />

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {process.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] || Sparkles;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <TiltCard3D
                    maxTilt={6}
                    glowColor="rgba(139, 92, 246, 0.2)"
                    className="relative flex h-full flex-col rounded-2xl glass-panel p-7 shadow-card-3d transition-colors hover:border-violet-400/45"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/35 bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 text-cyan-300 shadow-glow">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-3xl font-extrabold tracking-tight text-slate-700/90">
                        {step.num}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-6 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>

                    <div className="relative z-10 mt-5 inline-flex w-fit items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs font-medium text-cyan-200">
                      {step.detail}
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
