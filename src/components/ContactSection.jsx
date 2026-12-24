import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
} from 'lucide-react';
import { CONTACT } from '../data/content.js';

export default function ContactSection({ content }) {
  const { contact } = content;
  const { form } = contact;

  const [name, setName] = useState('');
  const [userContact, setUserContact] = useState('');
  const [serviceIndex, setServiceIndex] = useState(0);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !details.trim()) {
      setError(form.errorMsg);
      return;
    }
    setError('');

    const selectedService = form.services[serviceIndex] || form.services[0];
    const lines = [
      `Hi Naveenkumar, I'm reaching out from the SD AI Studio website.`,
      ``,
      `Name: ${name.trim()}`,
      userContact.trim() ? `Email/WhatsApp: ${userContact.trim()}` : null,
      `Service Needed: ${selectedService}`,
      `Project Details: ${details.trim()}`,
    ].filter((line) => line !== null);

    const url = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-96 rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            {contact.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {contact.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Project Inquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl glass-panel-strong p-6 shadow-card-3d sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  {form.nameLabel} *
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={form.namePlaceholder}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-contact"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  {form.contactLabel}
                </label>
                <input
                  id="inquiry-contact"
                  type="text"
                  value={userContact}
                  onChange={(e) => setUserContact(e.target.value)}
                  placeholder={form.contactPlaceholder}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="inquiry-service"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                {form.serviceLabel}
              </label>
              <select
                id="inquiry-service"
                value={serviceIndex}
                onChange={(e) => setServiceIndex(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25"
              >
                {form.services.map((svc, idx) => (
                  <option key={svc} value={idx} className="bg-slate-950 text-white">
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="inquiry-details"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                {form.detailsLabel} *
              </label>
              <textarea
                id="inquiry-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={form.detailsPlaceholder}
                className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25"
                required
              />
            </div>

            {error && (
              <p className="mt-3 text-xs font-medium text-rose-400" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-4 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(16,185,129,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-10px_rgba(6,182,212,0.7)] sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{form.submitLabel}</span>
              <Send className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-xs text-slate-400">{form.helper}</p>
          </motion.form>

          {/* Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Founder Contact Intro Card */}
            <div className="relative overflow-hidden rounded-2xl glass-panel p-5 shadow-card-3d">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-500/15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-violet-500/15 blur-2xl"
              />
              <div className="relative z-10 flex items-center gap-4">
                <div className="relative shrink-0">
                  <div
                    className="h-20 w-20 rounded-full p-[2.5px] sm:h-[88px] sm:w-[88px]"
                    style={{
                      background: 'linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%)',
                      boxShadow: '0 0 28px -4px rgba(139, 92, 246, 0.55), 0 0 18px -6px rgba(34, 211, 238, 0.5)',
                    }}
                  >
                    <img
                      src="/founder.png"
                      alt="Naveenkumar, Founder of SD AI Studio"
                      loading="lazy"
                      className="h-full w-full rounded-full bg-slate-900 object-cover object-top"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-[#0B1120] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
                    {contact.founderCard.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-cyan-300">
                    {contact.founderCard.role}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300/90">
                    {contact.founderCard.note}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={CONTACT.whatsappPrefilledUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl glass-panel p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  {contact.cards.whatsapp}
                </div>
                <div dir="ltr" className="mt-0.5 w-fit font-display text-lg font-bold text-white group-hover:text-emerald-200">
                  {CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="group flex items-center gap-4 rounded-2xl glass-panel p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-400/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                <PhoneCall className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  {contact.cards.phone}
                </div>
                <div dir="ltr" className="mt-0.5 w-fit font-display text-lg font-bold text-white group-hover:text-indigo-200">
                  {CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={CONTACT.emailHref}
              className="group flex items-center gap-4 rounded-2xl glass-panel p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <Mail className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {contact.cards.email}
                </div>
                <div dir="ltr" className="mt-0.5 w-fit truncate text-base font-bold text-white group-hover:text-cyan-200">
                  {CONTACT.email}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl glass-panel p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                  {contact.cards.location}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-200">
                  {contact.cards.availability}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
