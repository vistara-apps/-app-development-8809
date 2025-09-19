import React from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  FolderOpen, 
  Store, 
  BarChart3, 
  Users,
  Settings,
  Play
} from 'lucide-react';

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'generate', name: 'AI Generate', icon: Sparkles },
  { id: 'library', name: 'Media Library', icon: FolderOpen },
  { id: 'marketplace', name: 'Brand Marketplace', icon: Store },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'collaboration', name: 'Collaboration', icon: Users },
];

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <>
      {/* Mobile backdrop */}
      <div className="lg:hidden fixed inset-0 bg-black/50 z-40" />
      
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-surface/20 lg:translate-x-0 transform -translate-x-full lg:static lg:inset-0">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center px-6 py-4 border-b border-surface/20">
            <Play className="w-8 h-8 text-accent mr-3" />
            <h1 className="text-xl font-bold text-text-primary">VidFlow AI</h1>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-accent/20 text-accent border border-accent/30'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </button>
              );
            })}
          </nav>
          
          {/* Settings */}
          <div className="px-4 py-4 border-t border-surface/20">
            <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface/50 rounded-lg transition-colors duration-200">
              <Settings className="w-5 h-5 mr-3" />
              Settings
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;