import { cn } from '@/lib/utils'

export default function Input({ className, label, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-white/70">{label}</label>}
      <input
        className={cn(
          'w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20',
          'text-white placeholder-white/40 text-sm',
          'focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary/50',
          'transition-all duration-200',
          className
        )}
        {...props}
      />
    </div>
  )
}
