import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { SectionBackdrop } from './SectionBackdrop';

interface FormValues {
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

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedDraft, setPreparedDraft] = useState<{
    mailtoHref: string;
    summaryText: string;
  } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedDraft) {
      setPreparedDraft(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedDraft(null);
      return;
    }

    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:arjunm4017@gmail.com?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyLines)}`;

    setErrors({});
    setPreparedDraft({
      mailtoHref,
      summaryText: `To: arjunm4017@gmail.com\nSubject: ${values.subject.trim()}\n\n${bodyLines}`,
    });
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

  const copyPreparedMessage = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.summaryText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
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

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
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
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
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
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@company.com"
                  className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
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
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Internship opportunity / Project collaboration"
                className="mt-2 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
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
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell me about the role, project, or timeline..."
                className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[var(--text-muted)]">
                Static portfolio build: prepares a verified email draft without fake backend
                submission.
              </p>

              <MagneticButton
                type="submit"
                cursorLabel="DRAFT"
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Prepare Message</span>
              </MagneticButton>
            </div>

            {/* Honest Draft Confirmation State */}
            {preparedDraft && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4"
              >
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Message validated &amp; ready to send
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  No backend mail server is connected yet, so nothing was sent automatically. Open
                  this draft in your mail app or copy it below:
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  <a
                    href={preparedDraft.mailtoHref}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--pill-bg)] px-4 py-2 text-xs font-medium text-[var(--pill-fg)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyPreparedMessage}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
