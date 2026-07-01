import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

const Input = forwardRef(function Input({ className, type = 'text', error, ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        'w-full h-11 px-4 rounded-xl border bg-white text-text-primary text-sm',
        'placeholder:text-text-tertiary',
        'transition-colors duration-150 outline-none',
        'focus:ring-2 focus:ring-brand focus:ring-offset-0 focus:border-brand',
        error
          ? 'border-red-400 focus:ring-red-400 focus:border-red-400'
          : 'border-border hover:border-[#AEAEB2]',
        className
      )}
      {...props}
    />
  )
})

export default Input
