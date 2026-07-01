import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText, TrendingUp, MessageSquare, Compass, ArrowRight,
  Upload, Clock, CheckCircle2, AlertCircle, Activity,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { resumeService } from '@/services/resumeService'
import { careerService } from '@/services/careerService'
import { interviewService } from '@/services/interviewService'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Progress from '@/components/ui/Progress'
import { staggerContainer, fadeUp } from '@/animations/variants'
import { formatDate } from '@/utils/formatters'

const quickActions = [
  { label: 'Upload Resume', to: '/resume-analyzer', icon: Upload, color: 'text-blue-500 bg-blue-50' },
  { label: 'Skill Gap Analysis', to: '/skill-gap', icon: TrendingUp, color: 'text-purple-500 bg-purple-50' },
  { label: 'Interview Prep', to: '/interview-prep', icon: MessageSquare, color: 'text-green-500 bg-green-50' },
  { label: 'Career Guidance', to: '/career-guidance', icon: Compass, color: 'text-amber-500 bg-amber-50' },
]

function StatCard({ label, value, sub, icon: Icon, iconClass }) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-text-secondary mb-1">{label}</p>
          <p className="text-3xl font-bold text-text-primary leading-none">{value}</p>
          {sub && <p className="text-xs text-text-tertiary mt-2">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${iconClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </Card>
  )
}

function statusBadge(status) {
  const map = {
    PROCESSED: { variant: 'green', label: 'Processed' },
    PROCESSING: { variant: 'blue', label: 'Processing' },
    FAILED: { variant: 'red', label: 'Failed' },
  }
  const s = map[status] ?? { variant: 'default', label: status }
  return <Badge variant={s.variant}>{s.label}</Badge>
}

export default function Dashboard() {
  const { user } = useAuth()
  const [resumes, setResumes] = useState([])
  const [analyses, setAnalyses] = useState([])
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAll() {
      try {
        const [r, a, i] = await Promise.allSettled([
          resumeService.getMyResumes(),
          careerService.getMyAnalyses(),
          interviewService.getMySessions(),
        ])
        if (r.status === 'fulfilled') setResumes(r.value)
        if (a.status === 'fulfilled') setAnalyses(a.value)
        if (i.status === 'fulfilled') setInterviews(i.value)
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  const latestResume = resumes[0]
  const latestAnalysis = analyses[0]
  const firstName = user?.firstName ?? 'there'

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-8"
    >
      {/* Welcome */}
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">
          Good {getGreeting()}, {firstName} 👋
        </h1>
        <p className="text-sm text-text-secondary mt-1">Here's an overview of your career progress.</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Resumes Uploaded"
          value={resumes.length || '—'}
          sub={latestResume ? `Last: ${formatDate(latestResume.uploadedAt)}` : 'No uploads yet'}
          icon={FileText}
          iconClass="bg-blue-50 text-blue-500"
        />
        <StatCard
          label="Skill Analyses"
          value={analyses.length || '—'}
          sub={latestAnalysis ? `Latest: ${latestAnalysis.targetRole}` : 'Run your first analysis'}
          icon={TrendingUp}
          iconClass="bg-purple-50 text-purple-500"
        />
        <StatCard
          label="Interview Sessions"
          value={interviews.length || '—'}
          sub={interviews[0] ? `Latest: ${interviews[0].targetRole}` : 'No sessions yet'}
          icon={MessageSquare}
          iconClass="bg-green-50 text-green-500"
        />
        <StatCard
          label="Job Match"
          value={latestAnalysis ? `${latestAnalysis.overallMatch}%` : '—'}
          sub={latestAnalysis ? `For ${latestAnalysis.targetRole}` : 'Run gap analysis'}
          icon={Activity}
          iconClass="bg-amber-50 text-amber-500"
        />
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <motion.div variants={fadeUp} className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {quickActions.map((action) => (
                  <Link
                    key={action.label}
                    to={action.to}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-secondary transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${action.color}`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-text-primary">{action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-text-tertiary ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Latest Gap Analysis */}
        <motion.div variants={fadeUp} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex items-start justify-between flex-row">
              <CardTitle>Latest Gap Analysis</CardTitle>
              <Link to="/skill-gap">
                <Button variant="ghost" size="sm" className="text-brand">View All</Button>
              </Link>
            </CardHeader>
            <CardContent>
              {latestAnalysis ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">{latestAnalysis.targetRole}</p>
                      <p className="text-xs text-text-secondary mt-0.5">{formatDate(latestAnalysis.analyzedAt)}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-text-primary">{latestAnalysis.overallMatch}%</span>
                      <p className="text-xs text-text-secondary">match</p>
                    </div>
                  </div>
                  <Progress value={latestAnalysis.overallMatch} />
                  <p className="text-sm text-text-secondary leading-relaxed">{latestAnalysis.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {latestAnalysis.strongSkills?.slice(0, 4).map((s) => (
                      <Badge key={s.name} variant="green">{s.name}</Badge>
                    ))}
                    {latestAnalysis.missingSkills?.slice(0, 3).map((s) => (
                      <Badge key={s.name} variant="red">{s.name}</Badge>
                    ))}
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={TrendingUp}
                  message="No gap analysis yet"
                  action={{ label: 'Run Analysis', to: '/skill-gap' }}
                />
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Resumes */}
        <motion.div variants={fadeUp}>
          <Card>
            <CardHeader className="flex items-center justify-between flex-row">
              <CardTitle>Recent Resumes</CardTitle>
              <Link to="/resume-analyzer">
                <Button variant="ghost" size="sm" className="text-brand">Upload New</Button>
              </Link>
            </CardHeader>
            <CardContent>
              {resumes.length ? (
                <div className="space-y-3">
                  {resumes.slice(0, 4).map((r) => (
                    <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-secondary transition-colors">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">{r.originalFileName}</p>
                        <p className="text-xs text-text-tertiary">{formatDate(r.uploadedAt)}</p>
                      </div>
                      {statusBadge(r.status)}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Upload}
                  message="No resumes uploaded yet"
                  action={{ label: 'Upload Resume', to: '/resume-analyzer' }}
                />
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Interviews */}
        <motion.div variants={fadeUp}>
          <Card>
            <CardHeader className="flex items-center justify-between flex-row">
              <CardTitle>Interview Sessions</CardTitle>
              <Link to="/interview-prep">
                <Button variant="ghost" size="sm" className="text-brand">New Session</Button>
              </Link>
            </CardHeader>
            <CardContent>
              {interviews.length ? (
                <div className="space-y-3">
                  {interviews.slice(0, 4).map((s) => (
                    <Link
                      key={s.id}
                      to={`/interview-prep`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-secondary transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">{s.targetRole}</p>
                        <p className="text-xs text-text-tertiary">{s.totalQuestions} questions · {formatDate(s.generatedAt)}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={MessageSquare}
                  message="No interview sessions yet"
                  action={{ label: 'Start Prep', to: '/interview-prep' }}
                />
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

function EmptyState({ icon: Icon, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-surface-secondary border border-border flex items-center justify-center">
        <Icon className="w-5 h-5 text-text-tertiary" />
      </div>
      <p className="text-sm text-text-secondary">{message}</p>
      <Link to={action.to}>
        <Button variant="secondary" size="sm">{action.label}</Button>
      </Link>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
