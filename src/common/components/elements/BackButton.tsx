'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

type BackButtonProps = {
  url?: string
}

function BackButtonContent() {
  return (
    <>
      <ArrowLeft
        size={16}
        data-testid="back-icon"
        className="transition-transform duration-200 group-hover:-translate-x-1"
        aria-hidden="true"
      />
      <span>Back</span>
    </>
  )
}

export default function BackButton({ url }: BackButtonProps) {
  const router = useRouter()

  const handleOnClick = () => {
    if (url) {
      window.location.href = url
    } else {
      router.back()
    }
  }

  const className =
    'group inline-flex w-max items-center gap-2 pb-5 text-sm font-medium text-[var(--blue)] transition-opacity hover:opacity-80 cursor-pointer'

  return (
    <div className="w-fit">
      {url ? (
        <Link data-testid="back-button-url" href={url} className={className}>
          <BackButtonContent />
        </Link>
      ) : (
        <button
          type="button"
          data-testid="back-button"
          className={className}
          onClick={handleOnClick}
        >
          <BackButtonContent />
        </button>
      )}
    </div>
  )
}
