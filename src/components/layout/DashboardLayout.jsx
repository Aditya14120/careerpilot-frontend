import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'
import Sidebar from './Sidebar'
import { useAuth } from '@/context/AuthContext'
import Avatar from '@/components/ui/Avatar'
import { Link } from 'react-router-dom'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-white">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area */}
      <div className="lg:pl-60 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-xl border-b border-border flex items-center justify-between px-4 sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-surface-secondary transition-colors"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5 text-text-secondary" />
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <button
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center hover:bg-surface-secondary transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-text-secondary" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand rounded-full" />
            </button>
            <Link to="/profile">
              <Avatar
                name={user?.firstName ? `${user.firstName} ${user.lastName}` : user?.email}
                size="sm"
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
