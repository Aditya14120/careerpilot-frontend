import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useCounter } from '@/hooks/useCounter'

export default function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1800 }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.5 })
  const count = useCounter(target, duration, isVisible)

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
