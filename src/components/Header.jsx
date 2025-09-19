import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Bell, User } from 'lucide-react';

function Header() {
  return (
    <header className="bg-surface border-b border-surface/20 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search projects, assets..."
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50"
            />
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center space-x-4 ml-4">
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface/50 rounded-lg transition-colors duration-200">
            <Bell className="w-5 h-5" />
          </button>
          
          <ConnectButton />
          
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface/50 rounded-lg transition-colors duration-200">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;