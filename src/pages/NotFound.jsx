import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Button from '@/components/ui/Button'
import { staggerContainer, fadeUp } from '@/animations/variants'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-tertiary px-4">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="text-center max-w-md"
      >
        <motion.div variants={fadeUp} className="mb-8">
          <span className="text-8xl font-bold text-border select-none">404</span>
        </motion.div>
        <motion.h1 variants={fadeUp} className="text-2xl font-bold text-text-primary mb-3">
          Page not found
        </motion.h1>
        <motion.p variants={fadeUp} className="text-text-secondary mb-8">
          The page you're looking for doesn't exist or has been moved.
        </motion.p>
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="secondary" size="md" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Go Home
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button size="md">Dashboard</Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
