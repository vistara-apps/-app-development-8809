import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { BarChart3, TrendingUp, Eye, Play, Share2, Heart, Calendar } from 'lucide-react'

function Analytics() {
  const [timeRange, setTimeRange] = useState('30d')

  const timeRanges = [
    { id: '7d', label: '7 days' },
    { id: '30d', label: '30 days' },
    { id: '90d', label: '90 days' },
    { id: '1y', label: '1 year' },
  ]

  const metrics = [
    { label: 'Total Views', value: '145.2K', change: '+18%', icon: Eye, color: 'text-blue-400' },
    { label: 'Watch Time', value: '2,341h', change: '+22%', icon: Play, color: 'text-green-400' },
    { label: 'Engagement Rate', value: '8.7%', change: '+5%', icon: Heart, color: 'text-pink-400' },
    { label: 'Shares', value: '3,247', change: '+15%', icon: Share2, color: 'text-purple-400' },
  ]

  const topVideos = [
    { id: 1, title: 'Product Launch Demo', views: '45.2K', engagement: '9.2%', thumbnail: '🎬' },
    { id: 2, title: 'How-to Tutorial Series', views: '32.1K', engagement: '7.8%', thumbnail: '📚' },
    { id: 3, title: 'Brand Story Campaign', views: '28.5K', engagement: '8.9%', thumbnail: '🎭' },
    { id: 4, title: 'Behind the Scenes', views: '21.7K', engagement: '6.4%', thumbnail: '🎪' },
    { id: 5, title: 'Customer Testimonials', views: '17.8K', engagement: '8.1%', thumbnail: '⭐' },
  ]

  const audienceData = [
    { age: '18-24', percentage: 35, gender: { male: 45, female: 55 } },
    { age: '25-34', percentage: 42, gender: { male: 52, female: 48 } },
    { age: '35-44', percentage: 18, gender: { male: 48, female: 52 } },
    { age: '45+', percentage: 5, gender: { male: 40, female: 60 } },
  ]

  const viewsData = [
    { date: 'Jan 1', views: 1200 },
    { date: 'Jan 8', views: 1450 },
    { date: 'Jan 15', views: 1780 },
    { date: 'Jan 22', views: 2100 },
    { date: 'Jan 29', views: 1950 },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics Dashboard</h1>
          <p className="text-text-secondary mt-1">Track your video performance and audience insights</p>
        </div>
        
        <div className="flex gap-2">
          {timeRanges.map((range) => (
            <Button
              key={range.id}
              variant={timeRange === range.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range.id)}
            >
              {range.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{metric.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                  <p className="text-sm text-accent mt-1">{metric.change}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Views Over Time</h2>
            <BarChart3 className="w-5 h-5 text-text-secondary" />
          </div>
          
          <div className="space-y-4">
            {viewsData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{data.date}</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 bg-surface rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(data.views / 2500) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-text-primary w-12 text-right">
                    {(data.views / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Performing Videos */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Top Performing Videos</h2>
            <TrendingUp className="w-5 h-5 text-text-secondary" />
          </div>
          
          <div className="space-y-4">
            {topVideos.map((video, index) => (
              <div key={video.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-bg transition-colors">
                <div className="text-2xl">{video.thumbnail}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate">{video.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-text-secondary mt-1">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {video.engagement}
                    </span>
                  </div>
                </div>
                <div className="text-lg font-bold text-primary">#{index + 1}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Audience Demographics */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Audience Demographics</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Age Distribution */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-4">Age Distribution</h3>
            <div className="space-y-4">
              {audienceData.map((group) => (
                <div key={group.age} className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary w-16">{group.age}</span>
                  <div className="flex items-center gap-3 flex-1 mx-4">
                    <div className="flex-1 bg-surface rounded-full h-3">
                      <div 
                        className="bg-primary h-3 rounded-full transition-all duration-300"
                        style={{ width: `${group.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-text-primary w-8 text-right">
                      {group.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Geographic Distribution */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-4">Top Locations</h3>
            <div className="space-y-3">
              {[
                { country: 'United States', percentage: 45, flag: '🇺🇸' },
                { country: 'United Kingdom', percentage: 18, flag: '🇬🇧' },
                { country: 'Canada', percentage: 12, flag: '🇨🇦' },
                { country: 'Australia', percentage: 8, flag: '🇦🇺' },
                { country: 'Germany', percentage: 7, flag: '🇩🇪' },
              ].map((location) => (
                <div key={location.country} className="flex items-center gap-3">
                  <span className="text-lg">{location.flag}</span>
                  <span className="text-sm text-text-primary flex-1">{location.country}</span>
                  <span className="text-sm font-medium text-text-primary">{location.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analytics