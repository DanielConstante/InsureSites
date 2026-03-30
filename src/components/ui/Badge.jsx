import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-white/10 text-white border border-white/20',
  primary: 'bg-primary/20 text-primary border border-primary/30',
  secondary: 'bg-secondary/20 border border-secondary/30',
  success: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  glow: 'bg-secondary/20 border border-secondary/40 shadow-[0_0_12px_var(--color-secondary)]',
}

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
