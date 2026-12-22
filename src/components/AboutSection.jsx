import { motion } from 'framer-motion';
import {
  Award,
  Crown,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Users,
} from 'lucide-react';
import TiltCard3D from './TiltCard3D.jsx';
import { CONTACT } from '../data/content.js';

const BADGE_ICONS = [GraduationCap, Award, Crown, Users];

export default function AboutSection({ content, lang }) {
  const { about } = content;

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-violet-600/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 3D Founder Badge Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <TiltCard3D
              maxTilt={8}
              glowColor="rgba(6, 182, 212, 0.26)"
              className="relative overflow-hidden rounded-3xl border border-indigo-400/35 bg-gradient-to-br from-[#0f172a] via-[#091024] to-[#020617] p-7 shadow-[0_30px_70px_-20px_rgba(2,6,23,0.95)]"
            >
              {/* Subtle top holographic sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"
              />

              {/* Subtle 64-squares nod */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 grid grid-cols-4 gap-1 opacity-15"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-[2px] ${
                      (Math.floor(i / 4) + (i % 4)) % 2 === 0 ? 'bg-cyan-300' : 'bg-indigo-500'
                    }`}
                  />
                ))}
              </div>

              <div className="relative z-10 flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[2px] shadow-glow">
                  <img
                    src="/founder.png"
                    alt="Naveenkumar, Founder of SD AI Studio"
                    loading="lazy"
                    className="h-full w-full rounded-[14px] bg-[#060b19] object-cover object-top"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    <Crown className="h-3 w-3 text-amber-300" />
                    {about.role}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                    {about.name}
                  </h3>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{lang === 'en' ? CONTACT.locationEn : CONTACT.locationTa}</span>
                  </div>
                </div>
              </div>

              <p className="relative z-10 mt-5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5 text-xs font-medium leading-relaxed text-indigo-200">
                {about.credentials}
              </p>

              {/* 4 key stats */}
              <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
                {about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-3 text-center"
                  >
                    <div className="font-display text-2xl font-extrabold bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="relative z-10 mt-6 flex items-center gap-3">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-indigo-400/60 hover:bg-indigo-500/15"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/15"
                >
                  <Github className="h-4 w-4 text-slate-200" />
                  <span>GitHub</span>
                </a>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Right Credentials & Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300">
              {about.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {about.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {about.bio}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.badges.map((badge, idx) => {
                const Icon = BADGE_ICONS[idx] || Award;
                return (
                  <div
                    key={badge.title}
                    className="flex items-start gap-3.5 rounded-2xl glass-panel p-4 transition-colors hover:border-indigo-400/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{badge.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {badge.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
