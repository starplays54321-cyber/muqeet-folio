import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const isEndpointConfigured = Boolean(PROFILE.contact.formEndpoint.trim());

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage('');

    if (!validate()) return;

    if (!isEndpointConfigured) {
      setStatus('unconfigured');
      setStatusMessage(
        'Form validation passed, but no submission endpoint is connected yet. Add your Formspree or Web3Forms URL to PROFILE.contact.formEndpoint in src/data/portfolioData.ts to enable live delivery.'
      );
      return;
    }

    try {
      setStatus('submitting');
      const response = await fetch(PROFILE.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setStatusMessage(
        'Thank you for reaching out! Your message has been sent successfully.'
      );
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setStatus('error');
      setStatusMessage(
        'Something went wrong while sending your message. Please try again later or reach out directly via email.'
      );
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-graphite/35 py-24 sm:py-32"
    >
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="section-eyebrow">Contact</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-offwhite sm:text-4xl lg:text-[2.75rem]">
              Have a Project in Mind? Let&apos;s Make It Happen.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Whether you&apos;re a startup, a growing business, or an established
              brand looking to strengthen your digital presence, I&apos;d love to
              hear about your goals.
            </p>

            {/* Contact Details Cards */}
            <div className="mt-9 space-y-3.5">
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-graphite p-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Email
                  </p>
                  <p className="truncate font-display text-sm font-medium text-offwhite sm:text-base">
                    {PROFILE.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-graphite p-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Phone / WhatsApp
                  </p>
                  <p className="truncate font-display text-sm font-medium text-offwhite sm:text-base">
                    {PROFILE.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-graphite p-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Location
                  </p>
                  <p className="truncate font-display text-sm font-medium text-offwhite sm:text-base">
                    {PROFILE.contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Social Profiles (Editable Links)
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target={link.isPlaceholder ? undefined : '_blank'}
                    rel={link.isPlaceholder ? undefined : 'noopener noreferrer'}
                    onClick={
                      link.isPlaceholder ? (e) => e.preventDefault() : undefined
                    }
                    title={
                      link.isPlaceholder
                        ? `Add your ${link.name} URL in src/data/portfolioData.ts`
                        : link.name
                    }
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      link.isPlaceholder
                        ? 'border-dashed border-white/15 bg-charcoal/50 text-muted hover:border-lime-electric/40 hover:text-offwhite'
                        : 'border-white/15 bg-graphite text-offwhite hover:border-lime-electric hover:text-lime-electric'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[2rem] border border-white/[0.08] bg-graphite p-6 sm:p-10"
            >
              {!isEndpointConfigured && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-xs leading-relaxed text-amber-200/90">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    <strong>Form endpoint not connected yet.</strong> Connect a
                    free Formspree or Web3Forms endpoint in{' '}
                    <code className="rounded bg-charcoal/80 px-1.5 py-0.5 text-offwhite">
                      src/data/portfolioData.ts
                    </code>{' '}
                    to receive submissions directly in your inbox.
                  </span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your name"
                    className={`w-full rounded-2xl border bg-charcoal px-4 py-3.5 text-sm text-offwhite placeholder:text-muted/50 transition-colors focus:border-lime-electric focus:outline-none ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-charcoal px-4 py-3.5 text-sm text-offwhite placeholder:text-muted/50 transition-colors focus:border-lime-electric focus:outline-none ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Project inquiry, collaboration, or opportunity"
                  className={`w-full rounded-2xl border bg-charcoal px-4 py-3.5 text-sm text-offwhite placeholder:text-muted/50 transition-colors focus:border-lime-electric focus:outline-none ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me a little about your brand, goals, or project..."
                  className={`w-full resize-none rounded-2xl border bg-charcoal px-4 py-3.5 text-sm text-offwhite placeholder:text-muted/50 transition-colors focus:border-lime-electric focus:outline-none ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
                    status === 'success'
                      ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200'
                      : status === 'unconfigured'
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                        : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-lime-electric px-7 py-4 text-sm font-semibold text-charcoal transition-all duration-300 hover:bg-lime-dim hover:shadow-lime-glow disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-base"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
