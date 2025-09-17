import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  AlertTriangle, 
  DollarSign, 
  Trophy, 
  Puzzle, 
  Settings,
  Bell,
  User,
  Menu,
  X
} from 'lucide-react'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Incidents', href: '/incidents', icon: AlertTriangle },
    { name: 'Cost Optimization', href: '/cost-optimization', icon: DollarSign },
    { name: 'SRE Gamification', href: '/sre-gamification', icon: Trophy },
    { name: 'Integrations', href: '/integrations', icon: Puzzle },
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed top-0 left-0 h-full w-64 bg-dark-surface border-r border-dark-border">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-bold text-white">PredictOps AI</h1>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="h-6 w-6 text-dark-text-secondary" />
            </button>
          </div>
          <nav className="px-4 py-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-3 py-2 mb-1 rounded-md text-sm transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-dark-text-secondary hover:bg-dark-border hover:text-dark-text'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-dark-surface border-r border-dark-border">
          <div className="flex items-center px-6 py-4">
            <h1 className="text-xl font-bold text-white">PredictOps AI</h1>
          </div>
          <nav className="flex-1 px-4 py-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 mb-1 rounded-md text-sm transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-dark-text-secondary hover:bg-dark-border hover:text-dark-text'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 lg:px-6 py-4 bg-dark-surface border-b border-dark-border">
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6 text-dark-text-secondary" />
          </button>
          
          <div className="flex items-center space-x-4 ml-auto">
            <button className="p-2 rounded-md hover:bg-dark-border transition-colors">
              <Bell className="h-5 w-5 text-dark-text-secondary" />
            </button>
            <button className="p-2 rounded-md hover:bg-dark-border transition-colors">
              <Settings className="h-5 w-5 text-dark-text-secondary" />
            </button>
            <button className="p-2 rounded-md hover:bg-dark-border transition-colors">
              <User className="h-5 w-5 text-dark-text-secondary" />
            </button>
          </div>
        </div>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout