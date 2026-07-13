import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, CheckCircle2, XCircle, Sparkles, RefreshCw,
  TrendingUp, AlertTriangle, Lightbulb, Tag, ShieldCheck,
} from 'lucide-react'
import { resumeService } from '@/services/resumeService'
import { skillService } from '@/services/skillService'
import FileUpload from '@/components/common/FileUpload'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Progress from '@/components/ui/Progress'
import Spinner from '@/components/ui/Spinner'
import { staggerContainer, fadeUp, scaleIn } from '@/animations/variants'
import { formatDate } from '@/utils/formatters'

const proficiencyColor = {
  Expert: 'green',
  Advanced: 'blue',
  Intermediate: 'amber',
  Beginner: 'default',
}

function ScoreRing({ score, label, color }) {
  const getColor = () => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-amber-500'
    return 'text-red-400'
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`text-4xl font-bold ${getColor()}`}>{score}</div>
      <div className="text-xs text-text-secondary">{label}</div>
    </div>
  )
}

function SectionList({ icon: Icon, title, items, color }) {
  if (!items?.length) return null
  const colors = {
    green: 'bg-green-50 text-green-600 dark:bg-green-900/20',
    red: 'bg-red-50 text-red-500 dark:bg-red-900/20',
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20',
  }
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${colors[color]}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <span className="font-semibold text-sm text-text-primary">{title}</span>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              color === 'green' ? 'bg-green-500' :
              color === 'red' ? 'bg-red-400' :
              color === 'blue' ? 'bg-blue-500' : 'bg-amber-500'
            }`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ResumeAnalyzer() {
  const [resumes, setResumes] = useState([])
  const [selected, setSelected] = useState(null)
  const [skills, setSkills] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('analysis')

  useEffect(() => { loadResumes() }, [])

  async function loadResumes() {
    try {
      const data = await resumeService.getMyResumes()
      setResumes(data)
      if (data.length && !selected) {
        setSelected(data[0])
        loadSkills(data[0].id)
      }
    } catch { /* ignore */ }
  }

  async function loadSkills(resumeId) {
    try {
      const data = await skillService.getByResume(resumeId)
      if (data.totalCount > 0) setSkills(data)
    } catch {
      setSkills(null)
    }
  }

  async function handleUpload() {
    if (!file) { setError('Please select a PDF resume.'); return }
    setUploading(true)
    setError('')
    try {
      const uploaded = await resumeService.upload(file)
      await loadResumes()
      setSelected(uploaded)
      setFile(null)
      setSkills(null)
      setAnalysis(null)
      // Auto-analyze after upload
      await runAnalysis(uploaded.id)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  async function runAnalysis(resumeId) {
    setAnalyzing(true)
    setError('')
    try {
      const [analysisData, skillsData] = await Promise.all([
        skillService.analyze(resumeId),
        skillService.extract(resumeId),
      ])
      setAnalysis(analysisData)
      setSkills(skillsData)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Analysis failed. Please try again.')
    } finally {
      setAnalyzing(false)
    }
  }

  function selectResume(r) {
    setSelected(r)
    setSkills(null)
    setAnalysis(null)
    setError('')
    loadSkills(r.id)
  }

  const grouped = skills?.skills?.reduce((acc, s) => {
    acc[s.category] = acc[s.category] ?? []
    acc[s.category].push(s)
    return acc
  }, {})

  const tabs = [
    { id: 'analysis', label: 'Analysis' },
    { id: 'skills', label: `Skills${skills?.totalCount ? ` (${skills.totalCount})` : ''}` },
  ]

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-8"
    >
      {/* Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Resume Analyzer</h1>
        <p className="text-sm text-text-secondary mt-1">Upload your resume for an AI-powered analysis — ATS score, strengths, weaknesses, and actionable suggestions.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left panel */}
        <motion.div variants={fadeUp} className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload Resume</CardTitle>
            </CardHeader>
            <CardContent>
              <FileUpload onFile={setFile} />
              {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
              <Button
                onClick={handleUpload}
                disabled={!file || uploading || analyzing}
                className="w-full mt-4"
              >
                {uploading || analyzing
                  ? <><Spinner size="sm" className="border-white/30 border-t-white" /> {uploading ? 'Uploading…' : 'Analyzing…'}</>
                  : 'Upload & Analyze'}
              </Button>
            </CardContent>
          </Card>

          {resumes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Your Resumes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {resumes.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => selectResume(r)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                        selected?.id === r.id ? 'bg-brand/5 border border-brand/20' : 'hover:bg-surface-secondary'
                      }`}
                    >
                      <FileText className="w-4 h-4 text-brand flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-text-primary truncate">{r.originalFileName}</p>
                        <p className="text-xs text-text-tertiary">{formatDate(r.uploadedAt)}</p>
                      </div>
                      {r.status === 'PROCESSED' && <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />}
                      {r.status === 'FAILED' && <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Right panel */}
        <motion.div variants={fadeUp} className="lg:col-span-2 space-y-4">
          {!selected && (
            <Card className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-14 h-14 rounded-2xl bg-surface-secondary border border-border flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-text-tertiary" />
              </div>
              <p className="font-medium text-text-primary mb-1">No resume selected</p>
              <p className="text-sm text-text-secondary">Upload a resume or select one from the list</p>
            </Card>
          )}

          {selected && (
            <>
              {/* Resume header + re-analyze */}
              <Card>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary text-sm">{selected.originalFileName}</p>
                      <p className="text-xs text-text-tertiary">{formatDate(selected.uploadedAt)} · {selected.status}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => runAnalysis(selected.id)}
                    disabled={analyzing || selected.status !== 'PROCESSED'}
                    size="sm"
                    variant="secondary"
                  >
                    {analyzing
                      ? <><Spinner size="sm" /> Analyzing…</>
                      : <><RefreshCw className="w-3.5 h-3.5" /> Re-analyze</>
                    }
                  </Button>
                </div>
              </Card>

              <AnimatePresence mode="wait">
                {analyzing && (
                  <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Card className="flex flex-col items-center justify-center py-16">
                      <Spinner size="lg" />
                      <p className="text-sm font-medium text-text-primary mt-4">AI is analyzing your resume…</p>
                      <p className="text-xs text-text-secondary mt-1">Scoring, extracting skills, finding improvements</p>
                    </Card>
                  </motion.div>
                )}

                {!analyzing && (analysis || skills) && (
                  <motion.div key="results" variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                    {/* Tabs */}
                    <div className="flex gap-1 p-1 bg-surface-secondary rounded-xl w-fit">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-4 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                            activeTab === tab.id
                              ? 'bg-surface-primary text-text-primary shadow-sm'
                              : 'text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Analysis Tab */}
                    {activeTab === 'analysis' && analysis && (
                      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                        {/* Scores */}
                        <motion.div variants={fadeUp}>
                          <Card>
                            <div className="flex items-center justify-around py-4">
                              <ScoreRing score={analysis.overallScore} label="Overall Score" />
                              <div className="w-px h-12 bg-border" />
                              <ScoreRing score={analysis.atsScore} label="ATS Score" />
                            </div>
                            {analysis.summary && (
                              <p className="text-sm text-text-secondary border-t border-border pt-4 mt-2">{analysis.summary}</p>
                            )}
                          </Card>
                        </motion.div>

                        {/* Strengths & Weaknesses */}
                        <motion.div variants={fadeUp}>
                          <Card>
                            <div className="grid sm:grid-cols-2 gap-6">
                              <SectionList icon={TrendingUp} title="Strengths" items={analysis.strengths} color="green" />
                              <SectionList icon={AlertTriangle} title="Weaknesses" items={analysis.weaknesses} color="red" />
                            </div>
                          </Card>
                        </motion.div>

                        {/* Suggestions */}
                        {analysis.suggestions?.length > 0 && (
                          <motion.div variants={fadeUp}>
                            <Card>
                              <SectionList icon={Lightbulb} title="Suggestions to Improve" items={analysis.suggestions} color="blue" />
                            </Card>
                          </motion.div>
                        )}

                        {/* Missing sections + keyword suggestions */}
                        {(analysis.missingSections?.length > 0 || analysis.keywordSuggestions?.length > 0) && (
                          <motion.div variants={fadeUp}>
                            <Card>
                              <div className="space-y-5">
                                {analysis.missingSections?.length > 0 && (
                                  <SectionList icon={ShieldCheck} title="Missing Sections" items={analysis.missingSections} color="amber" />
                                )}
                                {analysis.keywordSuggestions?.length > 0 && (
                                  <div>
                                    <div className="flex items-center gap-2 mb-3">
                                      <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-purple-50 text-purple-600 dark:bg-purple-900/20">
                                        <Tag className="w-3.5 h-3.5" />
                                      </div>
                                      <span className="font-semibold text-sm text-text-primary">Recommended Keywords to Add</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      {analysis.keywordSuggestions.map((kw) => (
                                        <Badge key={kw} variant="default">{kw}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </Card>
                          </motion.div>
                        )}
                      </motion.div>
                    )}

                    {activeTab === 'analysis' && !analysis && (
                      <Card className="flex flex-col items-center justify-center py-16 text-center">
                        <Sparkles className="w-10 h-10 text-text-tertiary mb-4" />
                        <p className="font-medium text-text-primary mb-1">No analysis yet</p>
                        <p className="text-sm text-text-secondary mb-4">Click "Re-analyze" to run a full AI analysis</p>
                        <Button onClick={() => runAnalysis(selected.id)} size="sm" disabled={selected.status !== 'PROCESSED'}>
                          <Sparkles className="w-3.5 h-3.5" /> Analyze Resume
                        </Button>
                      </Card>
                    )}

                    {/* Skills Tab */}
                    {activeTab === 'skills' && (
                      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                        {skills?.totalCount > 0 ? (
                          <>
                            <motion.div variants={fadeUp}>
                              <Card>
                                <div className="flex items-center justify-between mb-4">
                                  <div>
                                    <p className="font-semibold text-text-primary">Extracted Skills</p>
                                    <p className="text-xs text-text-secondary mt-0.5">{skills.totalCount} skills identified</p>
                                  </div>
                                  <span className="text-3xl font-bold text-text-primary">{skills.totalCount}</span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                  {['Expert', 'Advanced', 'Intermediate', 'Beginner'].map((level) => {
                                    const count = skills.skills?.filter((s) => s.proficiencyLevel === level).length ?? 0
                                    if (!count) return null
                                    return (
                                      <div key={level} className="text-center p-3 rounded-xl bg-surface-secondary">
                                        <p className="text-xl font-bold text-text-primary">{count}</p>
                                        <p className="text-xs text-text-secondary">{level}</p>
                                      </div>
                                    )
                                  })}
                                </div>
                              </Card>
                            </motion.div>
                            {grouped && Object.entries(grouped).map(([cat, catSkills]) => (
                              <motion.div key={cat} variants={scaleIn}>
                                <Card>
                                  <CardHeader>
                                    <CardTitle className="text-base">{cat}</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                      {catSkills.map((s) => (
                                        <Badge key={s.name} variant={proficiencyColor[s.proficiencyLevel] ?? 'default'}>
                                          {s.name}
                                        </Badge>
                                      ))}
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </>
                        ) : (
                          <Card className="flex flex-col items-center justify-center py-16 text-center">
                            <Sparkles className="w-10 h-10 text-text-tertiary mb-4" />
                            <p className="font-medium text-text-primary mb-1">No skills extracted yet</p>
                            <p className="text-sm text-text-secondary mb-4">Run an analysis to extract skills automatically</p>
                          </Card>
                        )}
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {!analyzing && !analysis && !skills && selected.status === 'PROCESSED' && (
                  <motion.div key="prompt" variants={fadeUp}>
                    <Card className="flex flex-col items-center justify-center py-16 text-center">
                      <Sparkles className="w-10 h-10 text-text-tertiary mb-4" />
                      <p className="font-medium text-text-primary mb-1">Ready to analyze</p>
                      <p className="text-sm text-text-secondary mb-4">
                        Click "Re-analyze" above to get your ATS score, strengths, weaknesses, and skill breakdown
                      </p>
                    </Card>
                  </motion.div>
                )}

                {!analyzing && selected.status === 'PENDING' && (
                  <motion.div key="pending" variants={fadeUp}>
                    <Card className="flex flex-col items-center justify-center py-16 text-center">
                      <Spinner size="lg" />
                      <p className="text-sm text-text-secondary mt-4">Resume is being processed…</p>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
