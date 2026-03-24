'use client'

import { Home, Calculator, Briefcase, Users, ShoppingCart, BarChart3, Settings } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Dashboard', icon: Home, href: '/' },
  { label: 'Core Accounting', icon: Calculator, href: '/accounting' },
  { label: 'Projects', icon: Briefcase, href: '/projects' },
  { label: 'HR & Payroll', icon: Users, href: '/hr' },
  { label: 'Procurement', icon: ShoppingCart, href: '/procurement' },
  { label: 'Reports', icon: BarChart3, href: '/reports' },
  { label: 'Settings', icon: Settings, href: '/settings' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[250px] bg-white border-r border-slate-200 h-screen flex flex-col">
      {/* Logo Section */}
      <div className="px-6 py-8 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-primary">Modulo ERP</h1>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-4 py-8">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-4 py-6 border-t border-slate-200">
        <p className="text-xs text-slate-400 px-4">© 2026 Modulo Development</p>
      </div>
    </aside>
  )
}
