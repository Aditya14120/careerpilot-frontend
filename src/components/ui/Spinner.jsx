import { cn } from '@/utils/cn'

export default function Spinner({ size = 'md', className }) {
  const sizes = { sm: 'w-4 h-4 border-[1.5px]', md: 'w-5 h-5 border-2', lg: 'w-7 h-7 border-2' }
  return (
    <div
      className={cn(
        'rounded-full border-brand/30 border-t-brand animate-spin',
        sizes[size],
        className
      )}
    />
  )
}
