import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { submitContactMessage } from '@/lib/supabaseContact';
import useScrollReveal from './useScrollReveal';
import { resumeFile } from './portfolioAssets';

const projectTypes = [
  'Portfolio website',
  'Business website',
  'Dashboard / web app',
  'AI workflow',
  'AWS / cloud project',
  'Automation',
  'Other',
];

const initialFormData = {
  name: '',
  email: '',
  projectType: projectTypes[0],
  budgetTimeline: '',
  message: '',
  website: '',
};

function Field({
  label,
  value,
  onChange,
  type = 'text',
  rows,
  placeholder,
  autoComplete,
  required = true,
}) {
  const baseClass =
    'mt-2 w-full rounded-lg border border-silver/10 bg-silver/[0.035] px-4 py-3.5 font-body text-base text-silver outline-none transition placeholder:text-silver/32 focus:border-ion focus:bg-silver/[0.06] focus:ring-2 focus:ring-ion/10';

  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ion/88">{label}</span>
      {rows ? (
        <textarea
          value={value}
          onChange={onChange}
          rows={rows}
          required={required}
          className={`${baseClass} min-h-36 resize-none leading-relaxed`}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          className={baseClass}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ion/88">{label}</span>
      <select
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-lg border border-silver/10 bg-silver/[0.035] px-4 py-3.5 font-body text-base text-silver outline-none transition focus:border-ion focus:bg-silver/[0.06] focus:ring-2 focus:ring-ion/10"
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-obsidian text-silver">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function validateForm(formData) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (formData.name.trim().length < 2) {
    return 'Please enter your full name.';
  }

  if (!emailPattern.test(formData.email.trim())) {
    return 'Please enter a valid email address.';
  }

  if (formData.message.trim().length < 10) {
    return 'Please share a little more detail about the project.';
  }

  return '';
}

export default function ContactSection() {
  const [ref, isVisible] = useScrollReveal(0.12);
  const [formData, setFormData] = useState(initialFormData);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const updateField = (field) => (event) => {
    setErrorMessage('');
    setSent(false);
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSent(false);

    if (formData.website.trim()) {
      setFormData(initialFormData);
      setSent(true);
      window.setTimeout(() => setSent(false), 3200);
      return;
    }

    const validationError = validateForm(formData);

    if (validationError) {
      setErrorMessage(validationError);
      toast({
        title: 'Check the form',
        description: validationError,
        variant: 'destructive',
      });
      return;
    }

    setSending(true);

    try {
      await submitContactMessage(formData);
      setFormData(initialFormData);
      setSent(true);
      toast({
        title: 'Message received',
        description: 'Thanks. I will reply to you soon.',
      });
      window.setTimeout(() => setSent(false), 4200);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Message could not be sent.';
      setErrorMessage(message);
      toast({
        title: 'Message not sent',
        description: message,
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section ref={ref} className="relative overflow-hidden bg-obsidian px-6 py-28 text-silver md:px-12 md:py-40">
      <div className="absolute inset-0 editorial-noise opacity-[0.06]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            className="mb-5 block font-mono text-sm text-ion"
          >
            06 / Contact
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 34 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-heading text-5xl font-black leading-[0.92] md:text-7xl lg:text-8xl"
          >
            Let's build
            <br />
            something
            <br />
            memorable.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-8 max-w-xl border-l border-silver/14 pl-5 text-lg leading-relaxed text-silver/64"
          >
            Open to portfolio projects, freelance builds, dashboard concepts, AI workflows,
            mobile app workflows, automation, and cloud-ready deployments from Karachi,
            Pakistan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3"
          >
            {[
              { icon: Clock3, label: 'Fast response', value: '24 hour reply' },
              { icon: BriefcaseBusiness, label: 'Project scope', value: 'Web + cloud' },
              { icon: MessageSquare, label: 'Contact flow', value: 'Saved securely' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-lg border border-silver/10 bg-silver/[0.025] p-4">
                <Icon className="mb-3 text-ion" size={18} />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver/38">{label}</p>
                <p className="mt-1 text-sm text-silver/76">{value}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {[
              { href: 'mailto:abrehmanrana96@gmail.com', label: 'Email', icon: Mail },
              { href: 'tel:+923078266708', label: 'Phone', icon: Phone },
              { href: 'https://github.com/rehman22222', label: 'GitHub', icon: Github },
              { href: 'https://www.linkedin.com/in/rana-abdul-rehman-410a5b362', label: 'LinkedIn', icon: Linkedin },
              { href: resumeFile, label: 'Resume', icon: Download, download: 'Abdul_Rehman_Resume.pdf' },
            ].map(({ href, label, icon: Icon, download }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                download={download}
                className="inline-flex items-center gap-2 rounded-full border border-silver/14 px-4 py-2.5 font-mono text-sm text-silver/72 transition-colors hover:border-ion hover:text-ion"
                data-cursor-hover
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 34 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.22 }}
          onSubmit={submit}
          className="rounded-lg border border-silver/10 bg-charcoal/20 p-5 shadow-[0_24px_90px_rgba(0,0,0,0.28)] sm:p-7 lg:p-8"
        >
          <div className="mb-7 flex flex-col gap-3 border-b border-silver/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ion">Project inquiry</p>
              <h3 className="mt-2 font-heading text-3xl font-black text-silver">Tell me what you need.</h3>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ion/24 bg-ion/10 px-3 py-1.5 font-mono text-xs text-ion">
              <CheckCircle2 size={14} />
              Supabase linked
            </span>
          </div>

          <input
            className="hidden"
            tabIndex="-1"
            autoComplete="off"
            value={formData.website}
            onChange={updateField('website')}
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Name"
              value={formData.name}
              onChange={updateField('name')}
              placeholder="Your full name"
              autoComplete="name"
            />
            <Field
              label="Email"
              type="email"
              value={formData.email}
              onChange={updateField('email')}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <SelectField
              label="Project type"
              value={formData.projectType}
              onChange={updateField('projectType')}
              options={projectTypes}
            />
            <Field
              label="Budget / timeline"
              value={formData.budgetTimeline}
              onChange={updateField('budgetTimeline')}
              placeholder="Example: 2 weeks, student budget"
              required={false}
            />
          </div>

          <div className="mt-5">
            <Field
              label="Message"
              rows={5}
              value={formData.message}
              onChange={updateField('message')}
              placeholder="Share the goal, pages/features, deadline, and any live links."
            />
          </div>

          <AnimatePresence mode="wait">
            {(sent || errorMessage) && (
              <motion.div
                key={sent ? 'sent' : 'error'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`mt-5 flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${
                  sent
                    ? 'border-ion/30 bg-ion/10 text-ion'
                    : 'border-sage/30 bg-sage/10 text-ember'
                }`}
              >
                {sent ? <CheckCircle2 className="mt-0.5 shrink-0" size={17} /> : <AlertCircle className="mt-0.5 shrink-0" size={17} />}
                <span>{sent ? 'Message received. I will reply soon.' : errorMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-md text-sm leading-relaxed text-silver/46">
              Your message goes straight into my project inquiry database.
            </p>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-3 rounded-full bg-ion px-7 py-3.5 font-mono text-sm text-obsidian transition-colors hover:bg-copper hover:text-silver disabled:cursor-not-allowed disabled:opacity-60"
              data-cursor-hover
              data-cursor-label="Send"
            >
              {sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send message
                  <ArrowUpRight size={16} />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
