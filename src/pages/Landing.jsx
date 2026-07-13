import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText, TrendingUp, MessageSquare, Compass, ChevronRight,
  ArrowRight, Check, Star, ChevronDown,
} from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import ScrollReveal from '@/components/common/ScrollReveal'
import AnimatedCounter from '@/components/common/AnimatedCounter'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full py-20 md:py-28 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="blue" className="px-4 py-1 text-xs">
              AI-Powered Career Development ✦
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-[72px] font-bold text-text-primary leading-[1.04] tracking-tight text-balance max-w-4xl"
          >
            Your career,{' '}
            <span className="text-brand">intelligently</span>{' '}
            guided.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed text-balance"
          >
            CareerPilot analyzes your resume, identifies skill gaps, prepares you for interviews,
            and builds a personalized career roadmap — all powered by AI.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-3 mt-2">
            <Link to="/register">
              <Button size="xl" className="gap-2">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button
              variant="secondary"
              size="xl"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              See How It Works
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="text-xs text-text-tertiary">
            No credit card required · Free for students
          </motion.p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16 relative max-w-4xl mx-auto"
        >
          <div className="rounded-3xl border border-border shadow-[0_24px_80px_rgba(0,0,0,0.10)] overflow-hidden bg-surface-secondary">
            {/* Mock browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface-secondary border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 mx-4 h-6 bg-border/60 rounded-lg flex items-center justify-center">
                <span className="text-xs text-text-tertiary">careerpilot.app/dashboard</span>
              </div>
            </div>
            {/* Mock dashboard content */}
            <div className="p-6 grid grid-cols-3 gap-4">
              <div className="col-span-3 sm:col-span-1 bg-white rounded-2xl p-5 border border-border">
                <p className="text-xs text-text-tertiary mb-1">Resume Score</p>
                <p className="text-3xl font-bold text-text-primary">87<span className="text-base font-normal text-text-tertiary">/100</span></p>
                <div className="mt-3 w-full bg-border rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-brand" style={{ width: '87%' }} />
                </div>
              </div>
              <div className="col-span-3 sm:col-span-1 bg-white rounded-2xl p-5 border border-border">
                <p className="text-xs text-text-tertiary mb-1">Skills Identified</p>
                <p className="text-3xl font-bold text-text-primary">24</p>
                <p className="text-xs text-green-600 mt-1">+6 from last scan</p>
              </div>
              <div className="col-span-3 sm:col-span-1 bg-white rounded-2xl p-5 border border-border">
                <p className="text-xs text-text-tertiary mb-1">Job Match</p>
                <p className="text-3xl font-bold text-text-primary">72<span className="text-base font-normal text-text-tertiary">%</span></p>
                <p className="text-xs text-text-tertiary mt-1">For Frontend Engineer</p>
              </div>
              <div className="col-span-3 bg-white rounded-2xl p-5 border border-border">
                <p className="text-xs text-text-tertiary mb-3">Skill Gap Analysis</p>
                <div className="space-y-2.5">
                  {[
                    { skill: 'React.js', pct: 90 },
                    { skill: 'System Design', pct: 45 },
                    { skill: 'TypeScript', pct: 70 },
                  ].map(({ skill, pct }) => (
                    <div key={skill} className="flex items-center gap-3">
                      <span className="text-xs text-text-secondary w-28 flex-shrink-0">{skill}</span>
                      <div className="flex-1 bg-border rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-brand" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-text-tertiary w-8 text-right">{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── Features ────────────────────────────────────────────────────────────────
const features = [
  {
    icon: FileText,
    title: 'Resume Analysis',
    description: 'Upload your PDF resume and get instant AI-powered analysis with ATS score, strengths, and actionable improvement suggestions.',
  },
  {
    icon: TrendingUp,
    title: 'Skill Gap Analysis',
    description: 'Compare your current skills against your target role and get a clear roadmap of what to learn next.',
  },
  {
    icon: MessageSquare,
    title: 'Interview Preparation',
    description: 'Generate personalized interview questions tailored to your experience and target role with difficulty ratings and hints.',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description: 'Get a curated learning roadmap with certifications, projects, and resources aligned to your career goals.',
  },
]

function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <Badge variant="default" className="mb-4">Features</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight text-balance">
            Everything you need to land your dream job
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto text-balance">
            A complete AI-powered suite built specifically for students and early-career professionals.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => (
            <ScrollReveal key={feat.title} delay={i * 0.08}>
              <Card hover className="h-full flex flex-col group">
                <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                  <feat.icon className="w-5 h-5 text-brand" />
                </div>
                <h3 className="font-semibold text-text-primary mb-2">{feat.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feat.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────
const steps = [
  { number: '01', title: 'Upload Your Resume', desc: 'Upload your PDF resume in seconds. Our system extracts and understands your experience, education, and skills.' },
  { number: '02', title: 'AI Analysis', desc: 'Gemini AI deep-dives into your resume, extracts skills, analyzes gaps, and generates personalized recommendations.' },
  { number: '03', title: 'Your Career Roadmap', desc: 'Receive a personalized action plan: what to learn, how to prepare, and which roles match your profile best.' },
]

function HowItWorks() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-surface-secondary">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <Badge variant="default" className="mb-4">How It Works</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight text-balance">
            Three steps to career clarity
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px bg-border" />

          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12}>
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border border-border shadow-card flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-brand">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Statistics ───────────────────────────────────────────────────────────────
const stats = [
  { target: 10000, suffix: '+', label: 'Resumes Analyzed' },
  { target: 95, suffix: '%', label: 'ATS Accuracy' },
  { target: 500, suffix: '+', label: 'Students Placed' },
  { target: 4.9, suffix: '/5', label: 'User Rating', isFloat: true },
]

function Statistics() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.08} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-text-primary mb-2">
                {stat.isFloat ? (
                  <span>{stat.target}{stat.suffix}</span>
                ) : (
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                )}
              </div>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer at Google',
    content: 'CareerPilot\'s gap analysis showed me exactly what skills I was missing. I spent two months filling those gaps and landed my dream job.',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Product Manager at Flipkart',
    content: 'The interview preparation questions were spot-on. Three of the actual interview questions were almost identical to what CareerPilot generated.',
    rating: 5,
  },
  {
    name: 'Ananya Iyer',
    role: 'Data Scientist at Amazon',
    content: 'I was applying blindly before CareerPilot. The resume score helped me understand exactly what recruiters were looking for.',
    rating: 5,
  },
]

function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-surface-secondary">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <Badge variant="default" className="mb-4">Testimonials</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
            Loved by students everywhere
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <Card className="h-full flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed flex-1">"{t.content}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-xs font-semibold text-brand">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-tertiary">{t.role}</p>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'Is CareerPilot free?', a: 'Yes, CareerPilot is completely free for students. Upload your resume and get instant AI analysis at no cost.' },
  { q: 'What resume formats are supported?', a: 'We currently support PDF format (up to 5MB). This ensures accurate text extraction for AI analysis.' },
  { q: 'How does the AI analyze my resume?', a: 'We use Groq AI to extract skills, evaluate them against role requirements, and generate personalized recommendations.' },
  { q: 'How accurate is the skill gap analysis?', a: 'Our AI has been calibrated to real job descriptions and achieves 95% accuracy in identifying relevant skills for most tech and business roles.' },
  { q: 'Is my data secure?', a: 'Your resume data is stored securely and is never shared with third parties. You can delete your data at any time from your account settings.' },
]

function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <Badge variant="default" className="mb-4">FAQ</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
            Common questions
          </h2>
        </ScrollReveal>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div
                className="border border-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-surface-secondary transition-colors"
                >
                  <span className="font-medium text-text-primary text-sm">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-text-secondary flex-shrink-0 transition-transform duration-200',
                      open === i && 'rotate-180'
                    )}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? 'auto' : 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-sm text-text-secondary leading-relaxed">{faq.a}</p>
                </motion.div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-surface-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight text-balance mb-6">
            Ready to pilot your career?
          </h2>
          <p className="text-lg text-text-secondary mb-8 text-balance">
            Join thousands of students who have already used CareerPilot to land internships and full-time roles.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <Button size="xl" className="gap-2">
                Start for Free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="xl">Sign In</Button>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-4 mt-8">
            {['No credit card', 'Free forever', 'Cancel anytime'].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Check className="w-3.5 h-3.5 text-green-500" />
                {item}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
export default function Landing() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Statistics />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}
