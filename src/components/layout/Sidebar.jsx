import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FileText, TrendingUp, MessageSquare, Compass,
  User, Settings, LogOut, X,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Avatar from '@/components/ui/Avatar'
import { cn } from '@/utils/cn'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Resume Analyzer', to: '/resume-analyzer', icon: FileText },
  { label: 'Skill Gap', to: '/skill-gap', icon: TrendingUp },
  { label: 'Interview Prep', to: '/interview-prep', icon: MessageSquare },
  { label: 'Career Guidance', to: '/career-guidance', icon: Compass },
]

const bottomItems = [
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
]

function NavItem({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-brand text-white'
            : 'text-text-secondary hover:text-text-primary hover:bg-surface-secondary'
        )
      }
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </NavLink>
  )
}

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-16 border-b border-border flex-shrink-0">
        <div className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">CP</span>
        </div>
        <span className="font-semibold text-text-primary">CareerPilot</span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} onClick={onClose} />
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-border space-y-1">
        {bottomItems.map((item) => (
          <NavItem key={item.to} {...item} onClick={onClose} />
        ))}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-red-500 hover:bg-red-50 transition-all duration-150"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Sign Out
        </button>
      </div>

      {/* User badge */}
      {user && (
        <div className="px-3 pb-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-secondary border border-border">
            <Avatar name={user.firstName ? `${user.firstName} ${user.lastName}` : user.email} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-text-primary truncate">
                {user.firstName ? `${user.firstName} ${user.lastName}` : 'User'}
              </p>
              <p className="text-xs text-text-tertiary truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 border-r border-border bg-white fixed top-0 left-0 h-full z-30">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="lg:hidden fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-surface-secondary transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4 text-text-secondary" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
