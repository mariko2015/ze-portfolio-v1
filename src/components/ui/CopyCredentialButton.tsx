'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CopyCredentialButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Credential ID copied' : 'Copy credential ID'}
      className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--canvas)] px-2 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--blue)]/40 hover:text-[var(--blue)]"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Copy ID</span>
        </>
      )}
    </button>
  )
}
