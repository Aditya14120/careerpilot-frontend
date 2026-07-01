import { motion } from 'framer-motion'
import {
  Compass, BookOpen, Award, Code, ExternalLink, ChevronRight,
  Map, Zap, Target,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { staggerContainer, fadeUp, scaleIn } from '@/animations/variants'

const roadmapSteps = [
  {
    phase: 'Foundation',
    duration: '1–2 months',
    items: ['Learn core programming fundamentals', 'Understand data structures & algorithms', 'Build 2–3 small projects'],
    status: 'done',
  },
  {
    phase: 'Specialization',
    duration: '2–3 months',
    items: ['Pick a domain (frontend/backend/ML)', 'Learn domain-specific frameworks', 'Contribute to open source'],
    status: 'current',
  },
  {
    phase: 'Job Readiness',
    duration: '1 month',
    items: ['Polish resume & GitHub', 'Mock interviews', 'Apply to 10+ companies/week'],
    status: 'upcoming',
  },
]

const careers = [
  { title: 'Frontend Engineer', match: 85, skills: ['React', 'TypeScript', 'CSS'], salary: '₹8–20 LPA' },
  { title: 'Full Stack Developer', match: 72, skills: ['Node.js', 'React', 'MongoDB'], salary: '₹10–25 LPA' },
  { title: 'Backend Engineer', match: 65, skills: ['Java', 'Spring Boot', 'PostgreSQL'], salary: '₹9–22 LPA' },
]

const certifications = [
  { name: 'AWS Cloud Practitioner', provider: 'Amazon', level: 'Beginner', link: '#' },
  { name: 'Google Associate Cloud Engineer', provider: 'Google', level: 'Intermediate', link: '#' },
  { name: 'Meta Frontend Developer', provider: 'Meta', level: 'Beginner', link: '#' },
  { name: 'MongoDB Developer', provider: 'MongoDB', level: 'Intermediate', link: '#' },
]

const projects = [
  { title: 'Full-Stack Todo App', tech: ['React', 'Node.js', 'MongoDB'], impact: 'High' },
  { title: 'REST API with Auth', tech: ['Spring Boot', 'JWT', 'PostgreSQL'], impact: 'High' },
  { title: 'Personal Portfolio', tech: ['React', 'Tailwind CSS'], impact: 'Medium' },
  { title: 'Real-Time Chat App', tech: ['Socket.io', 'React', 'Node.js'], impact: 'High' },
]

const resources = [
  { title: 'The Odin Project', type: 'Course', free: true },
  { title: 'CS50 by Harvard', type: 'Course', free: true },
  { title: 'LeetCode', type: 'Practice', free: true },
  { title: 'System Design Primer', type: 'Guide', free: true },
  { title: 'Cracking the Coding Interview', type: 'Book', free: false },
]

export default function CareerGuidance() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl mx-auto space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Career Guidance</h1>
        <p className="text-sm text-text-secondary mt-1">Your personalized career roadmap and learning resources.</p>
      </motion.div>

      {/* Roadmap */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Map className="w-4 h-4 text-brand" />
              <CardTitle>Career Roadmap</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-6 top-6 bottom-6 w-px bg-border" />
              <div className="space-y-8">
                {roadmapSteps.map((step, i) => (
                  <div key={step.phase} className="relative flex gap-6 pl-0">
                    <div className={`relative z-10 w-12 h-12 rounded-2xl border-2 flex items-center justify-center flex-shrink-0 ${
                      step.status === 'done' ? 'bg-green-500 border-green-500' :
                      step.status === 'current' ? 'bg-brand border-brand' :
                      'bg-white border-border'
                    }`}>
                      <span className={`text-sm font-bold ${step.status === 'upcoming' ? 'text-text-tertiary' : 'text-white'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-text-primary">{step.phase}</h3>
                        <Badge variant={step.status === 'done' ? 'green' : step.status === 'current' ? 'blue' : 'default'}>
                          {step.status === 'done' ? 'Completed' : step.status === 'current' ? 'In Progress' : step.duration}
                        </Badge>
                      </div>
                      <ul className="space-y-1">
                        {step.items.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                            <ChevronRight className="w-3 h-3 text-text-tertiary flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Suggested careers */}
        <motion.div variants={scaleIn}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-brand" />
                <CardTitle>Suggested Careers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {careers.map((c) => (
                  <div key={c.title} className="p-4 rounded-xl border border-border hover:border-brand/30 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium text-text-primary">{c.title}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{c.salary}</p>
                      </div>
                      <Badge variant={c.match >= 80 ? 'green' : c.match >= 60 ? 'amber' : 'default'}>
                        {c.match}% match
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {c.skills.map((s) => (
                        <Badge key={s} variant="blue">{s}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Certifications */}
        <motion.div variants={scaleIn}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand" />
                <CardTitle>Recommended Certifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.link}
                    className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-brand/30 hover:bg-surface-secondary transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-medium text-text-primary">{cert.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-text-tertiary">{cert.provider}</p>
                        <Badge variant={cert.level === 'Beginner' ? 'green' : 'blue'}>{cert.level}</Badge>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-text-tertiary group-hover:text-brand transition-colors" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Suggested projects */}
        <motion.div variants={scaleIn}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-brand" />
                <CardTitle>Suggested Projects</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.title} className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-secondary transition-colors">
                    <div className="w-2 h-2 rounded-full bg-brand mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-text-primary">{p.title}</p>
                        <Badge variant={p.impact === 'High' ? 'blue' : 'default'}>{p.impact} Impact</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {p.tech.map((t) => (
                          <span key={t} className="text-xs text-text-tertiary bg-border px-2 py-0.5 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Learning resources */}
        <motion.div variants={scaleIn}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand" />
                <CardTitle>Learning Resources</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {resources.map((r) => (
                  <div key={r.title} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-secondary transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-3.5 h-3.5 text-brand" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{r.title}</p>
                        <p className="text-xs text-text-tertiary">{r.type}</p>
                      </div>
                    </div>
                    <Badge variant={r.free ? 'green' : 'default'}>{r.free ? 'Free' : 'Paid'}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
