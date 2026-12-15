'use client'

import { isValidElement, useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

function extractLanguage(children: ReactNode): string | null {
  if (isValidElement<{ className?: string }>(children)) {
    const cls = children.props?.className ?? ''
    const match = cls.match(/language-([\w-]+)/)
    if (match) return match[1]
  }
  return null
}

export default function CodeBlock({ children }: { children?: ReactNode }) {
  const code = useRef<HTMLPreElement>(null)
  const [status, setStatus] = useState<'Copy' | 'Copied' | 'Select code to copy'>('Copy')
  const timerRef = useRef<number | null>(null)
  const language = extractLanguage(children)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  async function copy() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    try {
      await navigator.clipboard.writeText(code.current?.textContent ?? '')
      setStatus('Copied')
      timerRef.current = window.setTimeout(() => setStatus('Copy'), 2000)
    } catch {
      setStatus('Select code to copy')
    }
  }

  return (
    <div className="relative my-6 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-neutral-800/90 bg-neutral-900/70 px-4 py-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
          {language ?? 'code'}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white"
          aria-label="Copy code to clipboard"
        >
          {status === 'Copied' ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span role="status">{status}</span>
        </button>
      </div>
      <pre ref={code} className="overflow-x-auto p-5 text-sm leading-7" tabIndex={0}>
        {children}
      </pre>
    </div>
  )
}
