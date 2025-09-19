import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import AppBar from './components/AppBar'
import Dashboard from './components/Dashboard'
import VideoGenerator from './components/VideoGenerator'
import MediaLibrary from './components/MediaLibrary'
import BrandMarketplace from './components/BrandMarketplace'
import Analytics from './components/Analytics'
import Collaboration from './components/Collaboration'
import Storyboard from './components/Storyboard'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'generate':
        return <VideoGenerator />
      case 'library':
        return <MediaLibrary />
      case 'marketplace':
        return <BrandMarketplace />
      case 'analytics':
        return <Analytics />
      case 'collaboration':
        return <Collaboration />
      case 'storyboard':
        return <Storyboard />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <AppBar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-auto">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App