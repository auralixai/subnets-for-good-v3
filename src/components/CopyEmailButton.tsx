"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback not required when mailto link is adjacent
    }
  };

  return (
    <div className="inline-flex items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-mono text-sm tracking-[0.04em] text-[#f1f2f3]/80 hover:text-[#f1f2f3] underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-[3px] border border-white/15 text-[#9ca3af] hover:text-[#05070a] hover:bg-[#f1f2f3] hover:border-[#f1f2f3] transition-colors cursor-pointer"
        aria-label={`Copy ${email} to clipboard`}
      >
        {copied ? (
          <>
            <Check className="w-3 h-3" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
