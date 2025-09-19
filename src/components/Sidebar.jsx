import React from 'react'
import { 
  LayoutDashboard, 
  Video, 
  FolderOpen, 
  Store, 
  BarChart3, 
  Users, 
  Storyboard,
  X
} from 'lucide-react'
import Button from './ui/Button'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'generate', label: 'AI Video Generator', icon: Video },
  { id: 'library', label: 'Media Library', icon: FolderOpen },
  { id: 'storyboard', label: 'AI Storyboard', icon: Storyboard },
  { id: 'collaboration', label: 'Collaboration', icon: Users },
  { id: 'marketplace', label: 'Brand Marketplace', icon: Store },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

function Sidebar({ currentView, setCurrentView, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface border-r border-surface/50
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-surface/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">VidFlow AI</span>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setCurrentView(item.id)
                        onClose()
                      }}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors
                        ${isActive 
                          ? 'bg-primary text-white' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-surface/50">
            <div className="bg-bg rounded-lg p-4">
              <h3 className="font-semibold text-sm mb-2">Upgrade to Pro</h3>
              <p className="text-xs text-text-secondary mb-3">
                Unlock unlimited AI renders and advanced features
              </p>
              <Button variant="primary" size="sm" className="w-full">
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar