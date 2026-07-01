import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ChevronDown, ChevronUp, Sparkles, Lightbulb } from 'lucide-react'
import { resumeService } from '@/services/resumeService'
import { interviewService } from '@/services/interviewService'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import Spinner from '@/components/ui/Spinner'
import { staggerContainer, fadeUp, scaleIn } from '@/animations/variants'
import { formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const difficultyVariant = { Easy: 'green', Medium: 'amber', Hard: 'red' }
const typeVariant = { Technical: 'blue', Behavioral: 'purple', Situational: 'default' }

function QuestionCard({ q, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div variants={scaleIn} layout>
      <div className="border border-border rounded-2xl overflow-hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-start gap-4 p-5 text-left hover:bg-surface-secondary transition-colors"
        >
          <span className="text-xs font-bold text-text-tertiary w-6 flex-shrink-0 mt-0.5">Q{index + 1}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary">{q.question}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant={typeVariant[q.type] ?? 'default'}>{q.type}</Badge>
              <Badge variant={difficultyVariant[q.difficulty] ?? 'default'}>{q.difficulty}</Badge>
            </div>
          </div>
          {open ? (
            <ChevronUp className="w-4 h-4 text-text-tertiary flex-shrink-0 mt-0.5" />
          ) : (
            <ChevronDown className="w-4 h-4 text-text-tertiary flex-shrink-0 mt-0.5" />
          )}
        </button>

        <AnimatePresence>
          {open && q.hint && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-0">
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                  <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-amber-700 mb-1">Hint</p>
                    <p className="text-xs text-amber-700 leading-relaxed">{q.hint}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function InterviewPrep() {
  const [resumes, setResumes] = useState([])
  const [sessions, setSessions] = useState([])
  const [resumeId, setResumeId] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [count, setCount] = useState(10)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [filterType, setFilterType] = useState('All')

  useEffect(() => {
    resumeService.getMyResumes()
      .then((data) => {
        const p = data.filter((r) => r.status === 'PROCESSED')
        setResumes(p)
        if (p.length) setResumeId(String(p[0].id))
      }).catch(() => {})

    interviewService.getMySessions().then(setSessions).catch(() => {})
  }, [])

  async function generate() {
    if (!resumeId) { setError('Please select a resume.'); return }
    if (!targetRole.trim()) { setError('Please enter a target role.'); return }
    setError('')
    setLoading(true)
    try {
      const data = await interviewService.generate({
        resumeId: parseInt(resumeId),
        targetRole: targetRole.trim(),
        numberOfQuestions: count,
      })
      setResult(data)
      interviewService.getMySessions().then(setSessions).catch(() => {})
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to generate questions. Make sure skills are extracted.')
    } finally {
      setLoading(false)
    }
  }

  const allTypes = ['All', 'Technical', 'Behavioral', 'Situational']
  const filtered = result?.questions?.filter((q) => filterType === 'All' || q.type === filterType) ?? []

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl mx-auto space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Interview Preparation</h1>
        <p className="text-sm text-text-secondary mt-1">Get AI-generated, personalized interview questions for your target role.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Config */}
        <motion.div variants={fadeUp} className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader><CardTitle>Generate Questions</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Resume</Label>
                <select
                  value={resumeId}
                  onChange={(e) => setResumeId(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm text-text-primary focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                >
                  <option value="">Select resume…</option>
                  {resumes.map((r) => (
                    <option key={r.id} value={r.id}>{r.originalFileName}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Target Role</Label>
                <Input
                  placeholder="e.g. Backend Engineer"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                />
              </div>

              <div>
                <Label>Number of Questions: {count}</Label>
                <input
                  type="range" min={5} max={20} value={count}
                  onChange={(e) => setCount(parseInt(e.target.value))}
                  className="w-full mt-1 accent-brand"
                />
                <div className="flex justify-between text-xs text-text-tertiary mt-1">
                  <span>5</span><span>20</span>
                </div>
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <Button onClick={generate} disabled={loading} className="w-full">
                {loading ? <><Spinner size="sm" className="border-white/30 border-t-white" /> Generating…</> : <><Sparkles className="w-4 h-4" /> Generate</>}
              </Button>
            </CardContent>
          </Card>

          {sessions.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Past Sessions</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {sessions.slice(0, 5).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setResult(s)}
                      className={`w-full text-left p-3 rounded-xl transition-colors ${result?.id === s.id ? 'bg-brand/5 border border-brand/20' : 'hover:bg-surface-secondary'}`}
                    >
                      <p className="text-xs font-medium text-text-primary">{s.targetRole}</p>
                      <p className="text-xs text-text-tertiary mt-0.5">{s.totalQuestions} questions · {formatDate(s.generatedAt)}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Questions */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Card className="flex flex-col items-center justify-center py-24">
                  <Spinner size="lg" />
                  <p className="text-sm text-text-secondary mt-4">Generating personalized questions…</p>
                  <p className="text-xs text-text-tertiary mt-1">This may take 15–30 seconds</p>
                </Card>
              </motion.div>
            )}

            {!loading && !result && (
              <motion.div key="empty" variants={fadeUp} initial="hidden" animate="visible">
                <Card className="flex flex-col items-center justify-center py-24 text-center">
                  <MessageSquare className="w-10 h-10 text-text-tertiary mb-4" />
                  <p className="font-medium text-text-primary mb-1">Ready to generate</p>
                  <p className="text-sm text-text-secondary">Configure the panel on the left and click Generate</p>
                </Card>
              </motion.div>
            )}

            {!loading && result && (
              <motion.div key={result.id} variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                {/* Header */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-bold text-text-primary">{result.targetRole}</h2>
                        <p className="text-xs text-text-secondary mt-0.5">{result.totalQuestions} questions · {formatDate(result.generatedAt)}</p>
                      </div>
                      <div className="flex gap-2">
                        {allTypes.map((t) => (
                          <button
                            key={t}
                            onClick={() => setFilterType(t)}
                            className={cn(
                              'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                              filterType === t
                                ? 'bg-brand text-white'
                                : 'bg-surface-secondary text-text-secondary hover:bg-border'
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Questions list */}
                <motion.div variants={staggerContainer} className="space-y-2">
                  {filtered.map((q, i) => (
                    <QuestionCard key={i} q={q} index={i} />
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
