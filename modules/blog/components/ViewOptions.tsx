import clsx from 'clsx'

type ViewOptionsProps = {
  option: 'grid' | 'list'
  setViewOption: (option: 'grid' | 'list') => void
  type: 'grid' | 'list'
  icon: JSX.Element
  label: string
}

export default function ViewOptions({
  option,
  setViewOption,
  icon,
  type,
  label,
}: ViewOptionsProps) {
  const isActive = option === type

  return (
    <button
      className={clsx(
        'flex h-9 w-9 items-center justify-center rounded-lg border border-transparent transition-all duration-200',
        isActive
          ? 'bg-[var(--blue-soft)] text-[var(--blue)] shadow-[0_0_0_1px_rgba(0,113,227,0.28)]'
          : 'bg-transparent text-[var(--muted)] hover:bg-black/[0.04] hover:text-[var(--ink)] dark:hover:bg-white/[0.06]'
      )}
      onClick={() => setViewOption(type)}
      data-umami-event={`Change Blog View to ${type}`}
      aria-label={label}
      type="button"
      aria-pressed={isActive}
    >
      {icon}
    </button>
  )
}
