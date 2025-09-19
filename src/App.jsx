import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VideoGenerator from './components/VideoGenerator';
import MediaLibrary from './components/MediaLibrary';
import BrandMarketplace from './components/BrandMarketplace';
import Analytics from './components/Analytics';
import Collaboration from './components/Collaboration';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'generate':
        return <VideoGenerator />;
      case 'library':
        return <MediaLibrary />;
      case 'marketplace':
        return <BrandMarketplace />;
      case 'analytics':
        return <Analytics />;
      case 'collaboration':
        return <Collaboration />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header />
        <main className="flex-1 p-4 lg:p-6">
          <div className="max-w-screen-2xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;