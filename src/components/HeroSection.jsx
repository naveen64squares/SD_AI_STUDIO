import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import HeroScene3D from './HeroScene3D.jsx';

export default function HeroSection({ content }) {
  const { hero } = content;

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Subtle engineering grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-fade opacity-75"
      />
      {/* Top gradient aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-cyan-500/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6 xl:col-span-6"
          >
            {/* Eyebrow badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {hero.headline.split('&').length === 2 ? (
                <>
                  {hero.headline.split('&')[0]}
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                    &amp;{hero.headline.split('&')[1]}
                  </span>
                </>
              ) : (
                hero.headline
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(99,102,241,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-10px_rgba(34,211,238,0.7)] sm:text-base"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-800/80 sm:text-base"
              >
                <span>{hero.secondaryCta}</span>
                <ExternalLink className="h-4 w-4 text-cyan-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Interactive 3D Scene Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-6 xl:col-span-6"
          >
            <HeroScene3D hintText={hero.interactiveHint} />

            {/* Subtle floating 3D depth glass badges (desktop/tablet) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-2 top-8 z-20 hidden rounded-2xl glass-panel px-4 py-2.5 shadow-card-3d sm:block"
            >
              <div className="font-display text-lg font-extrabold text-cyan-300">
                {hero.floatingStats[0].value}
              </div>
              <div className="text-[11px] font-medium text-slate-300">
                {hero.floatingStats[0].label}
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="pointer-events-none absolute right-2 top-16 z-20 hidden rounded-2xl glass-panel px-4 py-2.5 shadow-card-3d sm:block"
            >
              <div className="font-display text-lg font-extrabold text-indigo-300">
                {hero.floatingStats[1].value}
              </div>
              <div className="text-[11px] font-medium text-slate-300">
                {hero.floatingStats[1].label}
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
              className="pointer-events-none absolute bottom-12 left-4 z-20 hidden rounded-2xl glass-panel px-4 py-2.5 shadow-card-3d sm:block"
            >
              <div className="font-display text-lg font-extrabold text-violet-300">
                {hero.floatingStats[2].value}
              </div>
              <div className="text-[11px] font-medium text-slate-300">
                {hero.floatingStats[2].label}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mt-12 rounded-2xl glass-panel px-4 py-4 shadow-card-3d sm:mt-16 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {hero.trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-slate-200 lg:justify-center"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
