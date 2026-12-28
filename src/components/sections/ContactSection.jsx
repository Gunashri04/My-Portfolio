import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';
import SectionHeader from '../layout/SectionHeader';
import { PERSONAL_INFO, getGmailComposeUrl } from '../../data/profileData';

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Validates contact form fields before submission.
 * Returns an object keyed by field name containing error strings.
 */
function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

/**
 * Contact section featuring direct Email, LinkedIn, GitHub, Location links
 * alongside a validated EmailJS-ready contact form.
 */
export default function ContactSection() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error as the user edits it
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'idle', text: '' });

    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check whether EmailJS keys are configured in environment variables
    const keysMissing =
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId === 'your_service_id' ||
      templateId === 'your_template_id' ||
      publicKey === 'your_public_key';

    if (keysMissing) {
      setStatus({
        type: 'error',
        text: `EmailJS keys are not configured yet. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file, or email ${PERSONAL_INFO.email} directly.`,
      });
      return;
    }

    try {
      setIsSubmitting(true);

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formValues.name.trim(),
          from_email: formValues.email.trim(),
          subject: formValues.subject.trim(),
          message: formValues.message.trim(),
          to_name: PERSONAL_INFO.name,
        },
        { publicKey },
      );

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
      setFormValues(INITIAL_FORM_STATE);
      setFieldErrors({});
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to send message right now. Please try again or email ${PERSONAL_INFO.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const gmailFallbackHref = getGmailComposeUrl(
    formValues.subject || 'Portfolio Inquiry',
    formValues.message
      ? `From: ${formValues.name} (${formValues.email})\n\n${formValues.message}`
      : '',
  );

  const contactItems = [
    {
      icon: Download,
      label: 'Resume',
      value: 'Download Resume (PDF)',
      href: PERSONAL_INFO.resumePdf,
      download: 'Gunashri_V_I_Resume.pdf',
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: getGmailComposeUrl(),
      external: true,
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'linkedin.com/in/gunashrivenkat04',
      href: PERSONAL_INFO.linkedin,
      external: true,
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'github.com/Gunashri04',
      href: PERSONAL_INFO.github,
      external: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PERSONAL_INFO.location,
      href: null,
      external: false,
    },
  ];

  return (
    <section id="contact" className="border-t border-zinc-800/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Contact"
          title="Get in touch"
          subtitle="Reach out directly via email, connect on LinkedIn or GitHub, or send a message using the form."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#121218] p-5 transition-colors hover:border-[#8B5CF6]/50">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-zinc-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  {item.external && (
                    <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500" />
                  )}
                </div>
              );

              if (!item.href) {
                return <div key={item.label}>{content}</div>;
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  download={item.download}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="block focus:outline-none"
                >
                  {content}
                </a>
              );
            })}
          </motion.div>

          {/* Right Column: Interactive EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-800 bg-[#121218] p-6 md:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formValues.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-zinc-800 bg-[#181822] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-800 bg-[#181822] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={handleChange}
                  placeholder="Software Developer opportunity / Collaboration"
                  className="w-full rounded-xl border border-zinc-800 bg-[#181822] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-zinc-800 bg-[#181822] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {/* Submission Status Banner (Success / Error) */}
              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-red-500/30 bg-red-500/10 text-red-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                  )}
                  <div className="space-y-1">
                    <p>{status.text}</p>
                    {status.type === 'error' && (
                      <a
                        href={gmailFallbackHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A78BFA] underline underline-offset-4 hover:text-white"
                      >
                        Open in Gmail instead
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-all hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
