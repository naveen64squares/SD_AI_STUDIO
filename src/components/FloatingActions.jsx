import { MessageCircle, PhoneCall } from 'lucide-react';
import { CONTACT } from '../data/content.js';

export default function FloatingActions({ content }) {
  const { fab } = content;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3"
      aria-label="Quick contact actions"
    >
      {/* Green WhatsApp chat button */}
      <a
        href={CONTACT.whatsappPrefilledUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={fab.whatsappTitle}
        aria-label={fab.whatsappTitle}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-[0_10px_28px_-4px_rgba(16,185,129,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_14px_34px_-4px_rgba(16,185,129,0.9)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/35 [animation-duration:2.8s]"
        />
        <MessageCircle className="relative z-10 h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          {fab.whatsappTitle}
        </span>
      </a>

      {/* Indigo/blue Direct Call button */}
      <a
        href={CONTACT.phoneHref}
        title={fab.callTitle}
        aria-label={fab.callTitle}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-[0_10px_28px_-4px_rgba(79,70,229,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_14px_34px_-4px_rgba(59,130,246,0.9)]"
      >
        <PhoneCall className="relative z-10 h-5 w-5" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          {fab.callTitle}
        </span>
      </a>
    </div>
  );
}
