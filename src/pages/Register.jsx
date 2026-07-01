import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import { fadeUp, staggerContainer } from '@/animations/variants'

const initialForm = {
  firstName: '', lastName: '', email: '',
  password: '', confirmPassword: '',
  college: '', branch: '', graduationYear: '',
}

export default function Register() {
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { register, login } = useAuth()
  const navigate = useNavigate()

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setErrors((err) => ({ ...err, [e.target.name]: '', global: '' }))
  }

  function validate() {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'First name is required.'
    if (!form.lastName.trim()) e.lastName = 'Last name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    if (!form.password) e.password = 'Password is required.'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.'
    if (!form.graduationYear) e.graduationYear = 'Graduation year is required.'
    return e
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        college: form.college.trim() || undefined,
        branch: form.branch.trim() || undefined,
        graduationYear: parseInt(form.graduationYear),
      }
      await register(payload)
      await login(form.email.trim(), form.password)
      navigate('/dashboard')
    } catch (err) {
      const data = err.response?.data
      // Spring validation returns fieldErrors map
      if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
        setErrors(data.fieldErrors)
      } else {
        const msg = data?.message ?? (err.code === 'ERR_NETWORK' ? 'Cannot reach server. Make sure the backend is running on port 8080.' : 'Registration failed. Please try again.')
        setErrors({ global: msg })
      }
    } finally {
      setLoading(false)
    }
  }

  function field(name, label, type = 'text', placeholder = '') {
    return (
      <div>
        <Label htmlFor={name}>{label}</Label>
        <Input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={form[name]}
          onChange={onChange}
          error={!!errors[name]}
        />
        {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-tertiary px-4 py-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand rounded-xl flex items-center justify-center">
              <span className="text-white text-xs font-bold">CP</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">Create your account</h1>
          <p className="text-sm text-text-secondary mt-2">Start your career journey with CareerPilot</p>
        </motion.div>

        {/* Card */}
        <motion.div
          variants={fadeUp}
          className="bg-white rounded-3xl border border-border shadow-card p-8"
        >
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName" name="firstName" placeholder="Harsh"
                  value={form.firstName} onChange={onChange} error={!!errors.firstName} autoFocus
                />
                {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName" name="lastName" placeholder="Srivastava"
                  value={form.lastName} onChange={onChange} error={!!errors.lastName}
                />
                {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
              </div>
            </div>

            {field('email', 'Email', 'email', 'you@example.com')}

            {/* Password */}
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password" name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 8 characters"
                  value={form.password} onChange={onChange}
                  error={!!errors.password} className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword" name="confirmPassword"
                type="password" placeholder="Repeat password"
                value={form.confirmPassword} onChange={onChange}
                error={!!errors.confirmPassword}
              />
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Optional fields */}
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-text-tertiary mb-3">College and branch are optional</p>
              <div className="space-y-4">
                {field('college', 'College / University', 'text', 'IIT Delhi')}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="branch">Branch</Label>
                    <Input
                      id="branch" name="branch" placeholder="Computer Science"
                      value={form.branch} onChange={onChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="graduationYear">Grad Year *</Label>
                    <Input
                      id="graduationYear" name="graduationYear" type="number"
                      placeholder="2026" value={form.graduationYear} onChange={onChange}
                      min="2020" max="2035"
                      error={!!errors.graduationYear}
                    />
                    {errors.graduationYear && (
                      <p className="text-xs text-red-500 mt-1">{errors.graduationYear}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {errors.global && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-500 text-center">
                {errors.global}
              </motion.p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account…
                </span>
              ) : (
                <span className="flex items-center gap-2">Create Account <ArrowRight className="w-4 h-4" /></span>
              )}
            </Button>
          </form>
        </motion.div>

        <motion.p variants={fadeUp} className="text-center text-sm text-text-secondary mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-brand font-medium hover:underline">Sign in</Link>
        </motion.p>
      </motion.div>
    </div>
  )
}
