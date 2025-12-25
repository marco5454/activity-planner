import { NavLink } from 'react-router-dom'
import {
  Home,
  Calendar,
  DollarSign,
  BarChart,
  Settings,
  FileText,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
  const { isLeader } = useAuth()

  const navItems = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/activities', icon: FileText, label: 'Activities' },
    { to: '/calendar', icon: Calendar, label: 'Calendar' },
    { to: '/budget', icon: DollarSign, label: 'Budget' },
  ]

  if (isLeader) {
    navItems.push({ to: '/analytics', icon: BarChart, label: 'Analytics' })
  }

  navItems.push({ to: '/settings', icon: Settings, label: 'Settings' })

  return (
    <aside className="hidden lg:block fixed left-0 top-16 h-[calc(100vh-4rem)] w-60 bg-gray-50 border-r border-gray-200">
      <nav className="h-full overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                  isActive
                    ? 'bg-white text-primary border-l-4 border-primary'
                    : 'text-gray-700 hover:bg-white'
                }`
              }
            >
              <Icon size={20} />
              <span className="font-light">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
