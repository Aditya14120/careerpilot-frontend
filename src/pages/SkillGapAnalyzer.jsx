import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, AlertTriangle, CheckCircle2, ArrowUpCircle, Sparkles } from 'lucide-react'
import { resumeService } from '@/services/resumeService'
import { careerService } from '@/services/careerService'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Progress from '@/components/ui/Progress'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import Spinner from '@/components/ui/Spinner'
import { staggerContainer, fadeUp, scaleIn } from '@/animations/variants'
import { formatDate } from '@/utils/formatters'

const priorityVariant = { High: 'red', Medium: 'amber', Low: 'default' }

export default function SkillGapAnalyzer() {
  const [resumes, setResumes] = useState([])
  const [analyses, setAnalyses] = useState([])
  const [resumeId, setResumeId] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    resumeService.getMyResumes().then((data) => {
      const processed = data.filter((r) => r.status === 'PROCESSED')
      setResumes(processed)
      if (processed.length) setResumeId(String(processed[0].id))
    }).catch(() => {})

    careerService.getMyAnalyses().then(setAnalyses).catch(() => {})
  }, [])

  async function handleAnalyze() {
    if (!resumeId) { setError('Please select a resume.'); return }
    if (!targetRole.trim()) { setError('Please enter a target role.'); return }
    setError('')
    setLoading(true)
    try {
      const data = await careerService.analyze({ resumeId: parseInt(resumeId), targetRole: targetRole.trim() })
      setResult(data)
      careerService.getMyAnalyses().then(setAnalyses).catch(() => {})
    } catch (err) {
      setError(err.response?.data?.message ?? 'Analysis failed. Make sure you have extracted skills first.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Skill Gap Analyzer</h1>
        <p className="text-sm text-text-secondary mt-1">
          Discover what skills you need to land your target role.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Configuration */}
        <motion.div variants={fadeUp} className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader><CardTitle>Analyze Gap</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="resume">Resume</Label>
                <select
                  id="resume"
                  value={resumeId}
                  onChange={(e) => setResumeId(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm text-text-primary focus:ring-2 focus:ring-brand focus:border-brand outline-none"
                >
                  <option value="">Select a resume…</option>
                  {resumes.map((r) => (
                    <option key={r.id} value={r.id}>{r.originalFileName}</option>
                  ))}
                </select>
                {resumes.length === 0 && (
                  <p className="text-xs text-amber-600 mt-1">Upload and extract skills from a resume first.</p>
                )}
              </div>

              <div>
                <Label htmlFor="role">Target Role</Label>
                <Input
                  id="role"
                  placeholder="e.g. Frontend Engineer"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                />
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <Button onClick={handleAnalyze} disabled={loading} className="w-full">
                {loading ? <><Spinner size="sm" className="border-white/30 border-t-white" /> Analyzing…</> : <><Sparkles className="w-4 h-4" /> Analyze Gap</>}
              </Button>
            </CardContent>
          </Card>

          {/* Past analyses */}
          {analyses.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Past Analyses</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {analyses.slice(0, 5).map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setResult(a)}
                      className={`w-full text-left p-3 rounded-xl transition-colors ${result?.id === a.id ? 'bg-brand/5 border border-brand/20' : 'hover:bg-surface-secondary'}`}
                    >
                      <p className="text-xs font-medium text-text-primary">{a.targetRole}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-xs text-text-tertiary">{formatDate(a.analyzedAt)}</p>
                        <Badge variant={a.overallMatch >= 70 ? 'green' : a.overallMatch >= 40 ? 'amber' : 'red'}>
                          {a.overallMatch}%
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Card className="flex flex-col items-center justify-center py-24">
                  <Spinner size="lg" />
                  <p className="text-sm text-text-secondary mt-4">AI is analyzing your skill gap…</p>
                  <p className="text-xs text-text-tertiary mt-1">This usually takes 10–20 seconds</p>
                </Card>
              </motion.div>
            )}

            {!loading && !result && (
              <motion.div key="empty" variants={fadeUp} initial="hidden" animate="visible">
                <Card className="flex flex-col items-center justify-center py-24 text-center">
                  <TrendingUp className="w-10 h-10 text-text-tertiary mb-4" />
                  <p className="font-medium text-text-primary mb-1">Ready to analyze</p>
                  <p className="text-sm text-text-secondary">Select a resume, enter your target role, and click Analyze</p>
                </Card>
              </motion.div>
            )}

            {!loading && result && (
              <motion.div key={result.id} variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                {/* Overview */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-lg font-bold text-text-primary">{result.targetRole}</h2>
                        <p className="text-xs text-text-secondary mt-0.5">{formatDate(result.analyzedAt)}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-4xl font-bold text-text-primary">{result.overallMatch}<span className="text-xl font-normal text-text-tertiary">%</span></span>
                        <p className="text-xs text-text-secondary">overall match</p>
                      </div>
                    </div>
                    <Progress
                      value={result.overallMatch}
                      barClassName={result.overallMatch >= 70 ? 'bg-green-500' : result.overallMatch >= 40 ? 'bg-amber-500' : 'bg-red-400'}
                    />
                    {result.summary && (
                      <p className="mt-4 text-sm text-text-secondary leading-relaxed">{result.summary}</p>
                    )}
                  </Card>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Strong skills */}
                  <motion.div variants={scaleIn}>
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <CardTitle>Strong Skills</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {result.strongSkills?.length ? result.strongSkills.map((s) => (
                            <div key={s.name} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                              <div>
                                <p className="text-sm font-medium text-text-primary">{s.name}</p>
                                {s.relevance && <p className="text-xs text-text-tertiary">{s.relevance}</p>}
                              </div>
                            </div>
                          )) : <p className="text-sm text-text-tertiary">No strong matches found.</p>}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Missing skills */}
                  <motion.div variants={scaleIn}>
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          <CardTitle>Missing Skills</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {result.missingSkills?.length ? result.missingSkills.map((s) => (
                            <div key={s.name} className="flex items-start gap-3">
                              <Badge variant={priorityVariant[s.priority] ?? 'default'} className="flex-shrink-0 mt-0.5">{s.priority}</Badge>
                              <div>
                                <p className="text-sm font-medium text-text-primary">{s.name}</p>
                                {s.suggestion && <p className="text-xs text-text-tertiary">{s.suggestion}</p>}
                              </div>
                            </div>
                          )) : <p className="text-sm text-text-tertiary">No critical gaps found.</p>}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Skills to improve */}
                {result.skillsToImprove?.length > 0 && (
                  <motion.div variants={scaleIn}>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <ArrowUpCircle className="w-4 h-4 text-blue-500" />
                          <CardTitle>Skills to Improve</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {result.skillsToImprove.map((s) => (
                            <div key={s.name}>
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-sm font-medium text-text-primary">{s.name}</span>
                                <div className="flex items-center gap-2 text-xs text-text-secondary">
                                  <Badge variant="default">{s.currentLevel}</Badge>
                                  <span>→</span>
                                  <Badge variant="blue">{s.targetLevel}</Badge>
                                </div>
                              </div>
                              {s.suggestion && <p className="text-xs text-text-tertiary">{s.suggestion}</p>}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
