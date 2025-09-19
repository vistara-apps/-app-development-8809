import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { Upload, Search, Filter, Grid, List, Play, Download, Trash2, FolderPlus } from 'lucide-react'

function MediaLibrary() {
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Assets', count: 47 },
    { id: 'videos', name: 'Videos', count: 23 },
    { id: 'images', name: 'Images', count: 18 },
    { id: 'audio', name: 'Audio', count: 6 },
  ]

  const assets = [
    { id: 1, name: 'Product Launch Video', type: 'video', size: '45.2 MB', duration: '2:30', thumbnail: '🎬', date: '2024-01-15' },
    { id: 2, name: 'Brand Logo Animation', type: 'video', size: '12.8 MB', duration: '0:15', thumbnail: '🎭', date: '2024-01-14' },
    { id: 3, name: 'Hero Background', type: 'image', size: '3.2 MB', duration: null, thumbnail: '🖼️', date: '2024-01-13' },
    { id: 4, name: 'Voiceover Track', type: 'audio', size: '8.5 MB', duration: '1:45', thumbnail: '🎵', date: '2024-01-12' },
    { id: 5, name: 'Tutorial Series Intro', type: 'video', size: '28.7 MB', duration: '1:20', thumbnail: '📚', date: '2024-01-11' },
    { id: 6, name: 'Product Shots', type: 'image', size: '5.1 MB', duration: null, thumbnail: '📸', date: '2024-01-10' },
  ]

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || asset.type === selectedCategory.slice(0, -1)
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Media Library</h1>
          <p className="text-text-secondary mt-1">Organize and manage all your video assets</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FolderPlus className="w-4 h-4" />
            New Folder
          </Button>
          <Button variant="primary">
            <Upload className="w-4 h-4" />
            Upload Assets
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 border border-surface rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="border-0"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="border-0"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Assets Grid/List */}
      <Card className="p-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAssets.map((asset) => (
              <div key={asset.id} className="group bg-bg rounded-lg p-4 border border-surface/50 hover:border-primary/50 transition-colors">
                <div className="aspect-video bg-surface rounded-lg mb-3 flex items-center justify-center text-4xl">
                  {asset.thumbnail}
                </div>
                
                <h3 className="font-medium text-text-primary truncate mb-1">{asset.name}</h3>
                <p className="text-sm text-text-secondary">{asset.size}</p>
                {asset.duration && (
                  <p className="text-sm text-text-secondary">{asset.duration}</p>
                )}
                
                <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="outline" size="sm">
                    <Play className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAssets.map((asset) => (
              <div key={asset.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-bg transition-colors">
                <div className="text-2xl">{asset.thumbnail}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate">{asset.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {asset.size} • {asset.date} {asset.duration && `• ${asset.duration}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Play className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

export default MediaLibrary