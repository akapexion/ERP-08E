import React, { useState } from 'react'
import {
  LayoutGrid,
  Package,
  Receipt,
  Users,
  BarChart3,
  Factory,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: Package, label: 'Inventory' },
  { icon: Package, label: 'Employees' },
  { icon: Receipt, label: 'Orders' },
  { icon: Users, label: 'Customers' },
  { icon: BarChart3, label: 'Reports' },
  { icon: Factory, label: 'Suppliers' },
  { icon: CreditCard, label: 'Finance' },
  { icon: Settings, label: 'Settings' },
]

const Sidebar = () => {
  const [active, setActive] = useState('Dashboard')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`
        h-screen flex flex-col transition-all duration-300
        ${collapsed ? 'w-16' : 'w-56'}
      `}
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.15)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white border-opacity-10">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        >
          E
        </div>
        {!collapsed && (
          <span className="text-white font-semibold text-sm tracking-wide">
            ERP Suite
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-white text-opacity-50 hover:text-opacity-100 transition-opacity"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 flex flex-col gap-1 px-2 overflow-y-auto">
        {navItems.map(({ icon: Icon, label }) => {
          const isActive = active === label
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 w-full text-left
                ${isActive
                  ? 'text-white'
                  : 'text-white text-opacity-50 hover:text-opacity-80 hover:bg-white hover:bg-opacity-5'
                }
              `}
              style={isActive ? {
                background: 'rgba(99, 102, 241, 0.35)',
                boxShadow: '0 0 12px rgba(99, 102, 241, 0.3)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
              } : {}}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} className="flex-shrink-0" strokeWidth={2} />
              {!collapsed && <span className="font-medium">{label}</span>}
            </button>
          )
        })}
      </nav>

      {/* User Profile */}
      <div
        className="mx-2 mb-4 p-3 rounded-xl flex items-center gap-3"
        style={{
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}
        >
          A
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white text-xs font-semibold truncate">Admin User</p>
            <p className="text-white text-opacity-40 text-xs truncate">admin@erp.com</p>
          </div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar