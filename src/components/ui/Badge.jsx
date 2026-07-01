import { cn } from '@/utils/cn'

const variants = {
  default: 'bg-surface-secondary text-text-secondary border border-border',
  blue: 'bg-blue-50 text-blue-700 border border-blue-100',
  green: 'bg-green-50 text-green-700 border border-green-100',
  amber: 'bg-amber-50 text-amber-700 border border-amber-100',
  red: 'bg-red-50 text-red-600 border border-red-100',
  purple: 'bg-purple-50 text-purple-700 border border-purple-100',
}

export default function Badge({ className, variant = 'default', children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
