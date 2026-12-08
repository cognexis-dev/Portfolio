import { useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Github, Instagram, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type SocialLinkItem } from '../data/portfolio';

interface ContactSectionProps {
  onSelectPlaceholderLink: (item: { title: string; url: string; note: string }) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function getSocialIcon(id: SocialLinkItem['id']) {
  switch (id) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" />;
  }
}

export function ContactSection({ onSelectPlaceholderLink }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    message: string;
  } | null>(null);
  const mailtoLinkRef = useRef<HTMLAnchorElement | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    mailtoLinkRef.current?.click();
    setSubmitResult({
      message: `Your email draft for ${PORTFOLIO_CONFIG.contactEmailPlaceholder} has been prepared. Review and send it directly in Gmail or your email client.`,
    });
  };

  const formattedBody = `Hi Dhruvit,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

  const mailtoHref = `mailto:${encodeURIComponent(
    PORTFOLIO_CONFIG.contactEmailPlaceholder
  )}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
    formattedBody
  )}`;

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO_CONFIG.contactEmailPlaceholder
  )}&su=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
    formattedBody
  )}`;

  const handleCopyMessage = async () => {
    const textToCopy = `To: ${PORTFOLIO_CONFIG.contactEmailPlaceholder}\nSubject: ${
      form.subject || 'Portfolio Inquiry'
    }\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white dark:bg-[#060918]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-400">
                Get In Touch
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Have a Project in Mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Let&apos;s discuss ideas and create something meaningful together.
              </p>

              {/* Editable Placeholder Email Card */}
              <div className="mt-8 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1126] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email {PORTFOLIO_CONFIG.contactEmailIsPlaceholder ? '(Editable Placeholder)' : ''}
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_CONFIG.contactEmailPlaceholder}`}
                      target="_top"
                      className="block truncate font-mono text-sm font-medium text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400 transition-colors"
                    >
                      {PORTFOLIO_CONFIG.contactEmailPlaceholder}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-3">
                {PORTFOLIO_CONFIG.socials.map((social) =>
                  social.isPlaceholder ? (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() =>
                        onSelectPlaceholderLink({
                          title: `${social.label} Profile (Placeholder)`,
                          url: social.url,
                          note: `Replace this editable placeholder URL in src/data/portfolio.ts with your live ${social.label} link.`,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1126] px-4 py-2.5 text-xs font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {getSocialIcon(social.id)}
                      <span>{social.label}</span>
                    </button>
                  ) : (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1126] px-4 py-2.5 text-xs font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-blue-400 transition-colors"
                    >
                      {getSocialIcon(social.id)}
                      <span>{social.label}</span>
                      <span className="text-slate-400 dark:text-slate-500">·</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">{social.handle}</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0B1126] p-6 sm:p-8 shadow-sm"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060918] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060918] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Website, Android app, or collaboration"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060918] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share a brief overview of what you would like to build..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060918] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Hidden mailto anchor triggered on validated form submit */}
              <a
                ref={mailtoLinkRef}
                href={mailtoHref}
                target="_top"
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
              >
                Compose Email
              </a>

              {/* Honest Submission Feedback Banner */}
              {submitResult && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-blue-300 bg-blue-50 text-slate-900 dark:border-blue-800/80 dark:bg-blue-950/40 dark:text-slate-100 p-4 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <div className="space-y-2">
                      <p>{submitResult.message}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={gmailComposeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open in Gmail</span>
                        </a>
                        <a
                          href={mailtoHref}
                          target="_top"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 px-3 py-1.5 text-xs font-semibold hover:opacity-80 transition-opacity"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 px-3 py-1.5 text-xs font-semibold hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copied ? 'Copied' : 'Copy Message'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
