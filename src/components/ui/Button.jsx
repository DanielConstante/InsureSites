import { cn } from '@/lib/utils'

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200',
  outline: 'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium border border-white/20 text-white hover:bg-white/10 transition-all duration-200',
  glass: 'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200',
}

const sizes = {
  sm: 'text-sm px-4 py-2',
  md: 'text-base px-6 py-3',
  lg: 'text-lg px-8 py-4',
}

export default function Button({ children, variant = 'primary', size = 'md', className, ...props }) {
  return (
    <button className={cn(variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
