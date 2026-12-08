'use client';

import { useId, useState } from 'react';
import { CheckCircle2, CircleAlert, Loader2, Send } from 'lucide-react';
import { profile } from '@/data/profile';
import { buttonClasses } from './Button';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Fields = 'name' | 'email' | 'message';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  'w-full rounded-none border-0 border-b border-charcoal/35 bg-transparent px-0 py-3.5 text-lg text-charcoal placeholder:text-charcoal/40 transition-[border-color,box-shadow] duration-300 hover:border-charcoal focus:border-terracotta focus:shadow-[0_1px_0_0_#C16B45] focus:outline-none aria-[invalid=true]:border-terracotta-deep';

function validate(values: Record<Fields, string>) {
  const errors: Partial<Record<Fields, string>> = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'A sentence or two helps me reply properly.';
  return errors;
}

/**
 * Contact form. Posts JSON to `profile.contactFormEndpoint` when one is
 * configured; otherwise it hands the message to the visitor's email app.
 */
export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<Record<Fields, string>>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const endpoint = profile.contactFormEndpoint;

  const update = (field: Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Fields[])[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus('sent');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const field = (name: Fields) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    className: inputClasses,
  });

  const errorText = (name: Fields) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="mt-2.5 flex items-center gap-1.5 text-sm text-terracotta-deep">
        <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="eyebrow block text-charcoal/60">
            Name
          </label>
          <input type="text" autoComplete="name" placeholder="Your name" {...field('name')} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="eyebrow block text-charcoal/60">
            Email
          </label>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            {...field('email')}
          />
          {errorText('email')}
        </div>
      </div>

      <div className="mt-9">
        <label htmlFor={`${id}-message`} className="eyebrow block text-charcoal/60">
          Message
        </label>
        <textarea
          rows={5}
          placeholder="Tell me about the project, role or problem you have in mind."
          {...field('message')}
          className={cn(inputClasses, 'resize-y leading-relaxed')}
        />
        {errorText('message')}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={buttonClasses('primary', 'disabled:cursor-not-allowed disabled:opacity-60')}
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p role="status" aria-live="polite" className="min-h-5 flex-1 text-sm">
          {status === 'sent' && (
            <span className="flex items-center gap-2 text-sage-deep">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              {endpoint
                ? 'Message sent. I’ll get back to you soon.'
                : 'Your email app should now be open with the message ready to send.'}
            </span>
          )}
          {status === 'error' && (
            <span className="flex items-center gap-2 text-terracotta-deep">
              <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              That didn’t go through. Please try again, or email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
