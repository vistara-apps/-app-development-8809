import React from 'react'
import { Menu, Search, Bell, User } from 'lucide-react'
import Button from './ui/Button'

function AppBar({ onMenuClick }) {
  return (
    <header className="bg-surface border-b border-surface/50 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onMenuClick}
            className="lg:hidden"
          >
            <Menu className="w-4 h-4" />
          </Button>
          
          <div className="hidden sm:flex items-center">
            <h1 className="text-xl font-semibold text-text-primary">VidFlow AI</h1>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search projects, videos..."
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Bell className="w-4 h-4" />
          </Button>
          
          <Button variant="outline" size="sm">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default AppBar