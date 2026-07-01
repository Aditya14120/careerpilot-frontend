import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, GraduationCap, Building2, Calendar, Edit2, Save, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import { staggerContainer, fadeUp } from '@/animations/variants'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-border last:border-0">
      <div className="w-8 h-8 rounded-lg bg-surface-secondary flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-text-secondary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-text-tertiary">{label}</p>
        <p className="text-sm font-medium text-text-primary">{value || '—'}</p>
      </div>
    </div>
  )
}

export default function Profile() {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    college: user?.college ?? '',
    branch: user?.branch ?? '',
    graduationYear: user?.graduationYear ?? '',
  })

  const fullName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() || user?.email

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function save() {
    // In a real app: call API to update profile
    setEditing(false)
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-3xl mx-auto space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-bold text-text-primary">Profile</h1>
        <p className="text-sm text-text-secondary mt-1">Manage your personal information and preferences.</p>
      </motion.div>

      {/* Profile header */}
      <motion.div variants={fadeUp}>
        <Card>
          <div className="flex items-center gap-5">
            <Avatar name={fullName} size="xl" />
            <div className="flex-1">
              <h2 className="text-xl font-bold text-text-primary">{fullName}</h2>
              <p className="text-sm text-text-secondary">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="blue">{user?.role ?? 'USER'}</Badge>
                {user?.college && <Badge variant="default">{user.college}</Badge>}
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setEditing((v) => !v)}
            >
              {editing ? <><X className="w-3.5 h-3.5" /> Cancel</> : <><Edit2 className="w-3.5 h-3.5" /> Edit</>}
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Info / Edit */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader className="flex items-center justify-between flex-row">
            <CardTitle>Personal Information</CardTitle>
            {editing && (
              <Button size="sm" onClick={save}>
                <Save className="w-3.5 h-3.5" /> Save Changes
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {editing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>First Name</Label>
                    <Input name="firstName" value={form.firstName} onChange={onChange} />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input name="lastName" value={form.lastName} onChange={onChange} />
                  </div>
                </div>
                <div>
                  <Label>College / University</Label>
                  <Input name="college" value={form.college} onChange={onChange} placeholder="IIT Delhi" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Branch</Label>
                    <Input name="branch" value={form.branch} onChange={onChange} placeholder="Computer Science" />
                  </div>
                  <div>
                    <Label>Graduation Year</Label>
                    <Input name="graduationYear" type="number" value={form.graduationYear} onChange={onChange} placeholder="2026" />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <InfoRow icon={User} label="Full Name" value={fullName} />
                <InfoRow icon={Mail} label="Email" value={user?.email} />
                <InfoRow icon={Building2} label="College" value={user?.college} />
                <InfoRow icon={GraduationCap} label="Branch" value={user?.branch} />
                <InfoRow icon={Calendar} label="Graduation Year" value={user?.graduationYear} />
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Account info */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader><CardTitle>Account</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-secondary">
                <div>
                  <p className="text-sm font-medium text-text-primary">Account Type</p>
                  <p className="text-xs text-text-tertiary">Free plan</p>
                </div>
                <Badge variant="blue">Free</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-secondary">
                <div>
                  <p className="text-sm font-medium text-text-primary">Member Since</p>
                  <p className="text-xs text-text-tertiary">CareerPilot Beta</p>
                </div>
                <Badge variant="green">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
