import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useScrollAnimation';
import { MagneticButton } from './MagneticButton';
import { SectionBackdrop } from './SectionBackdrop';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim();

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const isSubmitting = submitStatus === 'submitting';

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (name.length < 2 || name.length > 100) {
      next.name = 'Please enter your name (2–100 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3 || subject.length > 150) {
      next.subject = 'Please add a subject line (3–150 characters).';
    }
    if (message.length < 10 || message.length > 3000) {
      next.message = 'Please write a message between 10 and 3,000 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === 'success' || submitStatus === 'error') {
      setSubmitStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silently ignore automated bot submissions that populate the honeypot field
    if (values.honeypot.trim().length > 0) {
      setValues(INITIAL_VALUES);
      setSubmitStatus('success');
      setFeedbackMessage('Thank you. Your message has been received.');
      return;
    }

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitStatus('idle');
      setFeedbackMessage('');
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      setErrors({});
      setSubmitStatus('error');
      setFeedbackMessage(
        'Form service is not configured yet (missing VITE_FORMSPREE_ENDPOINT). Please email arjunm4017@gmail.com directly.'
      );
      return;
    }

    setErrors({});
    setSubmitStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Portfolio Contact: ${values.subject.trim()}`,
          _replyto: values.email.trim(),
        }),
      });

      if (!response.ok) {
        let errorDetail = 'Unable to send your message right now. Please try again shortly.';
        try {
          const payload = (await response.json()) as {
            errors?: Array<{ message?: string }>;
            error?: string;
          };
          if (payload.errors?.[0]?.message) {
            errorDetail = payload.errors[0].message;
          } else if (payload.error) {
            errorDetail = payload.error;
          }
        } catch {
          // Preserve default error message when response body is not JSON
        }
        setSubmitStatus('error');
        setFeedbackMessage(errorDetail);
        return;
      }

      setValues(INITIAL_VALUES);
      setSubmitStatus('success');
      setFeedbackMessage(
        'Message sent successfully. Thank you for reaching out—I will reply to your email soon.'
      );
    } catch {
      setSubmitStatus('error');
      setFeedbackMessage(
        'Network error while sending your message. Your draft has been kept—please check your connection and try again.'
      );
    }
  };

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText('arjunm4017@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border)] px-4 py-24 sm:px-6 md:py-32 lg:px-10"
    >
      <SectionBackdrop variant="contact" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Prompt & Direct Channels */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
              05 / Contact
            </p>
            <h2 className="mt-4 text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Have an idea? <br />
              <span className="font-serif-editorial text-[1.08em] font-normal italic">
                Let&apos;s build something.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Open to AI Engineering, Machine Learning, and Software Development internships or
              collaborative technical projects.
            </p>
          </div>

          <div className="space-y-3">
            {/* Email Card with Copy Action */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-3.5 overflow-hidden">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Email
                  </span>
                  <a
                    href="mailto:arjunm4017@gmail.com"
                    className="block truncate text-sm font-medium text-[var(--text-primary)] hover:underline"
                  >
                    arjunm4017@gmail.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyDirectEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="https://github.com/ArjunM54"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">GitHub · ArjunM54</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/arjunm4017"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">LinkedIn · arjunm4017</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Formspree Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
            {/* Hidden spam-protection honeypot field */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
              <label htmlFor="contact-company">Leave this field empty</label>
              <input
                id="contact-company"
                name="_gotcha"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => handleChange('honeypot', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={isSubmitting}
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] focus:border-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent)]/40 focus:outline-none disabled:opacity-60"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={isSubmitting}
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@company.com"
                  className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] focus:border-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent)]/40 focus:outline-none disabled:opacity-60"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block font-mono-tech text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                disabled={isSubmitting}
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Internship opportunity / Project collaboration"
                className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] focus:border-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent)]/40 focus:outline-none disabled:opacity-60"
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-500">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                disabled={isSubmitting}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell me about the role, project, or timeline..."
                className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] focus:border-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent)]/40 focus:outline-none disabled:opacity-60"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[var(--text-muted)]">
                Direct messages are delivered to{' '}
                <span className="font-mono-tech text-[var(--text-secondary)]">
                  arjunm4017@gmail.com
                </span>
                .
              </p>

              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </MagneticButton>
            </div>

            {/* Accessible Submission Status Feedback */}
            <AnimatePresence mode="wait">
              {(submitStatus === 'success' || submitStatus === 'error') && feedbackMessage && (
                <motion.div
                  key={submitStatus}
                  role={submitStatus === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 ${
                    submitStatus === 'success'
                      ? 'border-[var(--accent-strong)] bg-[var(--bg-subtle)]'
                      : 'border-red-500/40 bg-red-500/5'
                  }`}
                >
                  {submitStatus === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {submitStatus === 'success' ? 'Message delivered' : 'Submission failed'}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {feedbackMessage}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
