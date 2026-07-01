import { cn } from '@/utils/cn'

export default function Label({ className, children, ...props }) {
  return (
    <label
      className={cn('block text-sm font-medium text-text-primary mb-1.5', className)}
      {...props}
    >
      {children}
    </label>
  )
}
