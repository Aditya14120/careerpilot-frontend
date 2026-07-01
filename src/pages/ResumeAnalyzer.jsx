import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, CheckCircle2, XCircle, AlertCircle, Sparkles,
  ChevronRight, RefreshCw,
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

export default function ResumeAnalyzer() {
  const [resumes, setResumes] = useState([])
  const [selected, setSelected] = useState(null)
  const [skills, setSkills] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [extracting, setExtracting] = useState(false)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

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
      setSkills(data)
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
    } catch (err) {
      setError(err.response?.data?.message ?? 'Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  async function handleExtract() {
    if (!selected) return
    setExtracting(true)
    setError('')
    try {
      const data = await skillService.extract(selected.id)
      setSkills(data)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Skill extraction failed. Please try again.')
    } finally {
      setExtracting(false)
    }
  }

  function selectResume(r) {
    setSelected(r)
    setSkills(null)
    loadSkills(r.id)
  }

  const grouped = skills?.skills?.reduce((acc, s) => {
    acc[s.category] = acc[s.category] ?? []
    acc[s.category].push(s)
    return acc
  }, {})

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
        <p className="text-sm text-text-secondary mt-1">Upload your resume and let AI extract your skills.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upload + Resume List */}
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
                disabled={!file || uploading}
                className="w-full mt-4"
              >
                {uploading ? <><Spinner size="sm" className="border-white/30 border-t-white" /> Uploading…</> : 'Upload & Analyze'}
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

        {/* Skills Panel */}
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
              {/* Selected resume info */}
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
                    onClick={handleExtract}
                    disabled={extracting || selected.status !== 'PROCESSED'}
                    size="sm"
                    variant={skills ? 'secondary' : 'primary'}
                  >
                    {extracting ? (
                      <><Spinner size="sm" /> Extracting…</>
                    ) : (
                      <><Sparkles className="w-3.5 h-3.5" /> {skills ? 'Re-extract' : 'Extract Skills'}</>
                    )}
                  </Button>
                </div>
              </Card>

              {/* Skills display */}
              <AnimatePresence mode="wait">
                {extracting && (
                  <motion.div key="extracting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Card className="flex flex-col items-center justify-center py-16">
                      <Spinner size="lg" />
                      <p className="text-sm text-text-secondary mt-4">AI is extracting your skills…</p>
                    </Card>
                  </motion.div>
                )}

                {!extracting && skills && (
                  <motion.div
                    key="skills"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-4"
                  >
                    {/* Summary */}
                    <motion.div variants={fadeUp}>
                      <Card>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="font-semibold text-text-primary">Skills Extracted</p>
                            <p className="text-xs text-text-secondary mt-0.5">{skills.totalCount} skills identified from your resume</p>
                          </div>
                          <div className="text-right">
                            <span className="text-3xl font-bold text-text-primary">{skills.totalCount}</span>
                            <p className="text-xs text-text-secondary">total</p>
                          </div>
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

                    {/* Grouped skills */}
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
                  </motion.div>
                )}

                {!extracting && !skills && selected.status === 'PROCESSED' && (
                  <motion.div key="prompt" variants={fadeUp}>
                    <Card className="flex flex-col items-center justify-center py-16 text-center">
                      <Sparkles className="w-10 h-10 text-text-tertiary mb-4" />
                      <p className="font-medium text-text-primary mb-1">Ready to extract skills</p>
                      <p className="text-sm text-text-secondary mb-4">Click "Extract Skills" to let AI analyze your resume</p>
                      <Button onClick={handleExtract} size="sm">
                        <Sparkles className="w-3.5 h-3.5" /> Extract Skills
                      </Button>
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
