import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '../data/content.js';

export default function LanguageSwitcher({
  lang,
  onSelectLang,
  label = 'Select language',
  onAfterSelect,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const activeLanguage = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    onSelectLang(code);
    setOpen(false);
    if (onAfterSelect) onAfterSelect();
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
          open
            ? 'border-cyan-400/60 bg-indigo-500/20 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)]'
            : 'border-slate-700/80 bg-slate-900/75 text-slate-200 hover:border-violet-400/60 hover:bg-indigo-500/15 hover:text-white'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
        <span className="font-display">{activeLanguage.shortCode}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180 text-cyan-300' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute end-0 top-full z-[70] mt-2 w-60 origin-top overflow-hidden rounded-2xl border border-indigo-400/25 bg-[#070d1e]/95 p-1.5 shadow-[0_24px_60px_-14px_rgba(2,6,23,0.95),0_0_0_1px_rgba(139,92,246,0.12)] backdrop-blur-2xl"
          >
            {/* Subtle gradient top hairline matching brand theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-violet-500/80 via-indigo-400/80 to-cyan-400/80"
            />

            <div className="max-h-[min(78vh,540px)] overflow-y-auto overscroll-contain pe-0.5 pt-0.5">
              {LANGUAGES.map((item) => {
                const isSelected = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(item.code)}
                    className={`group flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-start transition-all duration-150 ${
                      isSelected
                        ? 'bg-gradient-to-r from-violet-500/25 via-indigo-500/20 to-cyan-500/15 text-white ring-1 ring-inset ring-cyan-400/35'
                        : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold tracking-wider ${
                          isSelected
                            ? 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
                            : 'border-slate-700/80 bg-slate-900/90 text-slate-400 group-hover:border-slate-600 group-hover:text-slate-200'
                        }`}
                      >
                        {item.shortCode}
                      </span>
                      <span className="flex min-w-0 flex-col leading-tight">
                        <span
                          dir={item.dir}
                          className="truncate text-[13px] font-semibold"
                        >
                          {item.nativeName}
                        </span>
                        {item.englishName !== item.nativeName && (
                          <span className="truncate text-[10.5px] text-slate-400 group-hover:text-slate-300">
                            {item.englishName}
                          </span>
                        )}
                      </span>
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
