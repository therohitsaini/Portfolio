'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Copies the email address to the clipboard with inline confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (permissions / insecure context): fall back to mail.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 text-sm text-charcoal/70 transition-colors hover:text-charcoal"
    >
      {copied ? (
        <Check className="h-4 w-4 text-sage-deep" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? 'Copied to clipboard' : 'Copy address'}</span>
    </button>
  );
}
