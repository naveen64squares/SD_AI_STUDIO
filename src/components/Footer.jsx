import { Github, Linkedin, Mail, PhoneCall } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { CONTACT } from '../data/content.js';

export default function Footer({ content }) {
  const { footer, nav } = content;

  return (
    <footer className="border-t border-slate-800/80 bg-[#020617]/95">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 sm:pb-16 sm:pe-24 lg:px-8 lg:pe-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              {footer.quickLinksTitle}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              {footer.connectTitle}
            </h4>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={CONTACT.phoneHref}
                aria-label="Call Naveenkumar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-indigo-400/50 hover:text-white"
              >
                <PhoneCall className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.emailHref}
                aria-label="Email SD AI Studio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
            <p dir="ltr" className="mt-4 w-fit text-xs text-slate-500">{CONTACT.phoneDisplay}</p>
            <p dir="ltr" className="mt-1 w-fit text-xs text-slate-500">{CONTACT.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-start">
          <p>{footer.copyright}</p>
          <p>{footer.location || CONTACT.locationEn}</p>
        </div>
      </div>
    </footer>
  );
}
