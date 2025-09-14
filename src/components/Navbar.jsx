import React from 'react'
import { Ship, FileText, Package, Users, BarChart3 } from 'lucide-react'
import clsx from 'clsx'

const navigationItems = [
  { id: 'quote', label: 'Get Quote', icon: BarChart3 },
  { id: 'shipments', label: 'Shipments', icon: Ship },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'marketplace', label: 'Marketplace', icon: Users },
]

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="bg-surface border-b border-gray-200 shadow-sm">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-md">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="text-heading text-gray-900 font-bold">CargoFlow</span>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-base',
                    activeTab === item.id
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <select 
              value={activeTab} 
              onChange={(e) => setActiveTab(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              {navigationItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  )
}