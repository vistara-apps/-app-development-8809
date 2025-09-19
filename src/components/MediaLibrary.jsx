import React, { useState } from 'react';
import { FolderOpen, Upload, Search, Filter, Grid, List, Video, Image, Music } from 'lucide-react';

const mockAssets = [
  {
    id: 1,
    name: "Product Demo.mp4",
    type: "video",
    size: "45 MB",
    duration: "2:30",
    uploadDate: "2024-01-15",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&h=200&fit=crop"
  },
  {
    id: 2,
    name: "Brand Logo.png",
    type: "image",
    size: "2.1 MB",
    uploadDate: "2024-01-14",
    thumbnail: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=300&h=200&fit=crop"
  },
  {
    id: 3,
    name: "Background Music.mp3",
    type: "audio",
    size: "8.5 MB",
    duration: "3:45",
    uploadDate: "2024-01-13",
    thumbnail: null
  }
];

function MediaLibrary() {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return Video;
      case 'image':
        return Image;
      case 'audio':
        return Music;
      default:
        return FolderOpen;
    }
  };

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || asset.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
          <FolderOpen className="w-8 h-8 text-accent mr-3" />
          Media Library
        </h1>
        <p className="text-text-secondary">
          Organize and manage all your video assets, images, and audio files in one place.
        </p>
      </div>
      
      {/* Controls */}
      <div className="card">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          
          {/* Filters and Upload */}
          <div className="flex items-center space-x-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <option value="all">All Types</option>
              <option value="video">Videos</option>
              <option value="image">Images</option>
              <option value="audio">Audio</option>
            </select>
            
            <div className="flex items-center border border-surface/20 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-accent/20 text-accent' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-accent/20 text-accent' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            
            <button className="btn-primary flex items-center">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </button>
          </div>
        </div>
        
        {/* Assets Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAssets.map((asset) => {
              const TypeIcon = getTypeIcon(asset.type);
              return (
                <div key={asset.id} className="bg-bg rounded-lg overflow-hidden hover:bg-bg/80 transition-colors border border-surface/20 group">
                  <div className="aspect-video bg-surface flex items-center justify-center relative">
                    {asset.thumbnail ? (
                      <img 
                        src={asset.thumbnail} 
                        alt={asset.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <TypeIcon className="w-12 h-12 text-text-secondary" />
                    )}
                    {asset.duration && (
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                        {asset.duration}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-text-primary truncate group-hover:text-accent transition-colors">
                      {asset.name}
                    </h3>
                    <div className="flex items-center justify-between text-sm text-text-secondary mt-1">
                      <span>{asset.size}</span>
                      <span>{new Date(asset.uploadDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAssets.map((asset) => {
              const TypeIcon = getTypeIcon(asset.type);
              return (
                <div key={asset.id} className="flex items-center p-4 bg-bg rounded-lg hover:bg-bg/80 transition-colors border border-surface/20">
                  <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mr-4">
                    {asset.thumbnail ? (
                      <img 
                        src={asset.thumbnail} 
                        alt={asset.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <TypeIcon className="w-6 h-6 text-text-secondary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary">{asset.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary mt-1">
                      <span>{asset.type}</span>
                      <span>{asset.size}</span>
                      {asset.duration && <span>{asset.duration}</span>}
                      <span>{new Date(asset.uploadDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MediaLibrary;