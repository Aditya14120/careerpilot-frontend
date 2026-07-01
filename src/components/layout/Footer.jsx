import { Link } from 'react-router-dom'
import { Globe, Share2, Link2 } from 'lucide-react'
import Separator from '@/components/ui/Separator'

const footerLinks = {
  Product: [
    { label: 'Resume Analyzer', to: '/resume-analyzer' },
    { label: 'Skill Gap', to: '/skill-gap' },
    { label: 'Interview Prep', to: '/interview-prep' },
    { label: 'Career Guidance', to: '/career-guidance' },
  ],
  Company: [
    { label: 'About', to: '/#about' },
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Profile', to: '/profile' },
    { label: 'Settings', to: '/settings' },
  ],
}

const social = [
  { icon: Globe, label: 'GitHub', href: '#' },
  { icon: Share2, label: 'Twitter', href: '#' },
  { icon: Link2, label: 'LinkedIn', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-surface-secondary border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">CP</span>
              </div>
              <span className="font-semibold text-text-primary">CareerPilot</span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              AI-powered career development platform for students and professionals.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-[#AEAEB2] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-tertiary">
            © {new Date().getFullYear()} CareerPilot. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-text-tertiary hover:text-text-secondary transition-colors">Privacy</a>
            <a href="#" className="text-xs text-text-tertiary hover:text-text-secondary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
