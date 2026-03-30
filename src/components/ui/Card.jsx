import { cn } from '@/lib/utils'

export function Card({ className, children, ...props }) {
  return (
    <div className={cn('glass-card p-6', className)} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ className, children }) {
  return <div className={cn('mb-4', className)}>{children}</div>
}

export function CardContent({ className, children }) {
  return <div className={cn('', className)}>{children}</div>
}

export function CardFooter({ className, children }) {
  return <div className={cn('mt-4 pt-4 border-t border-white/10', className)}>{children}</div>
}
