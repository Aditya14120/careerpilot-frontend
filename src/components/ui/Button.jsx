import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-hover active:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
  secondary: 'bg-surface-secondary text-text-primary border border-border hover:bg-[#E8E8ED] active:bg-border focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2',
  ghost: 'text-text-primary hover:bg-surface-secondary active:bg-border focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2',
  danger: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2',
  outline: 'border border-brand text-brand hover:bg-brand/5 active:bg-brand/10 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
}

const sizes = {
  sm: 'h-8 px-3 text-sm rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2',
  xl: 'h-14 px-8 text-base rounded-2xl gap-2.5',
}

const Button = forwardRef(function Button(
  { className, variant = 'primary', size = 'md', disabled, children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 outline-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
})

export default Button
