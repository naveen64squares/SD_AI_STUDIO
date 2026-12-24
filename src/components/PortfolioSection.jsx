import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Crown,
  ExternalLink,
  Layers,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import TiltCard3D from './TiltCard3D.jsx';

function WebsiteMockup({ url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/70 bg-[#050b18] shadow-[0_18px_40px_-15px_rgba(2,6,23,0.9)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div dir="ltr" className="mx-2 flex-1 truncate rounded-md border border-slate-700/60 bg-slate-950/90 px-2.5 py-0.5 text-left text-[10px] font-medium text-slate-400">
          https://{url}
        </div>
      </div>

      {/* Academy landing preview */}
      <div className="relative p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950">
              <Crown className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-bold tracking-tight text-white">
              Coimbatore Chess Centre
            </span>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
            Admissions Open
          </span>
        </div>

        <div className="mt-4 grid grid-cols-12 gap-3">
          <div className="col-span-7 flex flex-col justify-center">
            <div className="text-xs font-extrabold leading-snug text-white sm:text-sm">
              Master Strategy &amp; Compete with Confidence
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-400">
              Structured beginner-to-tournament coaching in Coimbatore.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-md bg-indigo-500 px-2.5 py-1 text-[9px] font-semibold text-white">
                Book Free Trial
              </span>
              <span className="rounded-md border border-slate-700 px-2 py-1 text-[9px] font-medium text-slate-300">
                Programs
              </span>
            </div>
          </div>

          {/* Stylized mini chessboard visual */}
          <div className="col-span-5 flex items-center justify-end">
            <div className="grid h-24 w-24 grid-cols-4 grid-rows-4 overflow-hidden rounded-lg border border-indigo-400/30 shadow-glow">
              {Array.from({ length: 16 }).map((_, idx) => {
                const row = Math.floor(idx / 4);
                const col = idx % 4;
                const isLight = (row + col) % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-center ${
                      isLight ? 'bg-slate-800/90' : 'bg-indigo-950/95'
                    }`}
                  >
                    {idx === 5 && <Crown className="h-3.5 w-3.5 text-amber-300" />}
                    {idx === 10 && <Trophy className="h-3 w-3 text-cyan-300" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3">
          {[
            ['1,000+', 'Trained'],
            ['200+', 'Active'],
            ['FIDE', 'Rated Coach'],
          ].map(([val, lbl]) => (
            <div key={lbl} className="rounded-lg bg-slate-900/70 px-2 py-1.5 text-center">
              <div className="text-[11px] font-bold text-white">{val}</div>
              <div className="text-[9px] text-slate-400">{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PortalMockup({ url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/70 bg-[#050b18] shadow-[0_18px_40px_-15px_rgba(2,6,23,0.9)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div dir="ltr" className="mx-2 flex-1 truncate rounded-md border border-slate-700/60 bg-slate-950/90 px-2.5 py-0.5 text-left text-[10px] font-medium text-cyan-300/90">
          https://{url}
        </div>
      </div>

      {/* Portal dashboard UI preview */}
      <div className="relative p-4 sm:p-5">
        <div className="pointer-events-none absolute -left-6 bottom-0 h-28 w-28 rounded-full bg-cyan-500/20 blur-2xl" />
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-white">Academy Management Portal</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[9px] font-semibold text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Live Sync
          </span>
        </div>

        {/* Mini KPI row */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
            <Users className="h-3.5 w-3.5 text-cyan-400" />
            <div className="mt-1 text-xs font-extrabold text-white">200+</div>
            <div className="text-[9px] text-slate-400">Active Students</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
            <Calendar className="h-3.5 w-3.5 text-indigo-400" />
            <div className="mt-1 text-xs font-extrabold text-white">Batches</div>
            <div className="text-[9px] text-slate-400">Organized</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
            <div className="mt-1 text-xs font-extrabold text-white">Live</div>
            <div className="text-[9px] text-slate-400">Tracking</div>
          </div>
        </div>

        {/* Mini table rows */}
        <div className="mt-3 space-y-1.5">
          {[
            { batch: 'Beginner Foundation', slot: 'Tue / Thu • 5:00 PM', status: 'Active' },
            { batch: 'Intermediate Tactics', slot: 'Wed / Fri • 6:00 PM', status: 'Active' },
            { batch: 'Tournament Squad', slot: 'Sat / Sun • 10:00 AM', status: 'Live' },
          ].map((row) => (
            <div
              key={row.batch}
              className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-2.5 py-1.5"
            >
              <div>
                <div className="text-[10px] font-semibold text-slate-200">{row.batch}</div>
                <div className="text-[9px] text-slate-500">{row.slot}</div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-300">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSection({ content }) {
  const { portfolio } = content;

  return (
    <section id="portfolio" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            {portfolio.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {portfolio.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {portfolio.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {portfolio.items.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <TiltCard3D
                maxTilt={5}
                glowColor={
                  project.mockupType === 'portal'
                    ? 'rgba(6, 182, 212, 0.22)'
                    : 'rgba(99, 102, 241, 0.22)'
                }
                className="group flex h-full flex-col rounded-3xl glass-panel-strong p-5 shadow-card-3d transition-colors duration-300 hover:border-indigo-400/45 sm:p-7"
              >
                {/* Live mockup preview */}
                <div className="relative z-10">
                  {project.mockupType === 'website' ? (
                    <WebsiteMockup url={project.displayUrl} />
                  ) : (
                    <PortalMockup url={project.displayUrl} />
                  )}
                </div>

                {/* Meta badges */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    {portfolio.liveLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium text-indigo-200">
                    <Layers className="h-3 w-3 text-cyan-300" />
                    {portfolio.builtWithLabel}: {project.builtWith}
                  </span>
                </div>

                <h3 className="relative z-10 mt-4 font-display text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="relative z-10 mt-5 space-y-2 flex-1">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
                  <span dir="ltr" className="truncate text-xs font-medium text-slate-400">
                    {project.displayUrl}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-cyan"
                  >
                    <span>{portfolio.visitLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
