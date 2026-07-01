import { cn } from '@/utils/cn'

export default function Progress({ value = 0, className, barClassName, showLabel = false }) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('relative', className)}>
      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700 ease-out', barClassName ?? 'bg-brand')}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="absolute right-0 -top-5 text-xs font-medium text-text-secondary">{clamped}%</span>
      )}
    </div>
  )
}
