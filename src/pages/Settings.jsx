import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Lock, Trash2, Eye, EyeOff, ShieldAlert } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import Separator from '@/components/ui/Separator'
import { staggerContainer, fadeUp } from '@/animations/variants'

function Toggle({ enabled, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-border last:border-0">
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        {description && <p className="text-xs text-text-secondary mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${enabled ? 'bg-brand' : 'bg-border'}`}
        aria-checked={enabled}
        role="switch"
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  )
}

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    analysis: true,
    interview: false,
    newsletter: false,
  })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [saving, setSaving] = useState(false)

  function toggleNotif(key) {
    setNotifications((n) => ({ ...n, [key]: !n[key] }))
  }

  async function savePassword(e) {
    e.preventDefault()
    if (passwords.next !== passwords.confirm) return
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    setPasswords({ current: '', next: '', confirm: '' })
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-2xl mx-auto space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary mt-1">Manage your account settings and preferences.</p>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-brand" />
              <CardTitle>Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Toggle
              enabled={notifications.email}
              onChange={() => toggleNotif('email')}
              label="Email Notifications"
              description="Receive updates to your registered email"
            />
            <Toggle
              enabled={notifications.analysis}
              onChange={() => toggleNotif('analysis')}
              label="Analysis Complete"
              description="Get notified when your skill analysis is ready"
            />
            <Toggle
              enabled={notifications.interview}
              onChange={() => toggleNotif('interview')}
              label="Interview Reminders"
              description="Remind you to practice interview questions"
            />
            <Toggle
              enabled={notifications.newsletter}
              onChange={() => toggleNotif('newsletter')}
              label="Newsletter"
              description="Career tips and platform updates"
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Password */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-brand" />
              <CardTitle>Change Password</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={savePassword} className="space-y-4">
              <div>
                <Label>Current Password</Label>
                <div className="relative">
                  <Input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={passwords.current}
                    onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
                    className="pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary"
                    tabIndex={-1}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <Label>New Password</Label>
                <Input
                  type="password" placeholder="At least 8 characters"
                  value={passwords.next}
                  onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
                />
              </div>
              <div>
                <Label>Confirm New Password</Label>
                <Input
                  type="password" placeholder="Repeat new password"
                  value={passwords.confirm}
                  error={passwords.confirm && passwords.confirm !== passwords.next}
                  onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
                />
                {passwords.confirm && passwords.confirm !== passwords.next && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match.</p>
                )}
              </div>
              <Button
                type="submit"
                disabled={saving || !passwords.current || !passwords.next || passwords.next !== passwords.confirm}
                size="md"
              >
                {saving ? 'Saving…' : 'Update Password'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger zone */}
      <motion.div variants={fadeUp}>
        <Card className="border-red-100">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500" />
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 rounded-xl bg-red-50 border border-red-100">
              <p className="text-sm font-medium text-red-700 mb-1">Delete Account</p>
              <p className="text-xs text-red-600 mb-4">
                This will permanently delete your account and all associated data including resumes,
                analyses, and interview sessions. This action cannot be undone.
              </p>
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Type DELETE to confirm"
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  className="max-w-xs"
                />
                <Button
                  variant="danger"
                  size="sm"
                  disabled={deleteConfirm !== 'DELETE'}
                  onClick={() => {}}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
