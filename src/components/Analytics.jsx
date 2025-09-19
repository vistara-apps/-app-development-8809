import React from 'react';
import { BarChart3, TrendingUp, Eye, Users, Clock, Play } from 'lucide-react';

const mockAnalytics = {
  totalViews: 125000,
  totalWatchTime: 4200,
  avgEngagement: 8.5,
  subscriberGrowth: 12.3,
  topVideos: [
    {
      id: 1,
      title: "Product Launch Video",
      views: 45000,
      engagement: 9.2,
      thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Brand Story Campaign",
      views: 38000,
      engagement: 8.8,
      thumbnail: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&h=200&fit=crop"
    }
  ]
};

function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
          <BarChart3 className="w-8 h-8 text-accent mr-3" />
          Analytics Dashboard
        </h1>
        <p className="text-text-secondary">
          Track your video performance and gain insights to optimize your content strategy.
        </p>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Total Views</p>
              <p className="text-2xl font-bold text-text-primary mt-1">
                {mockAnalytics.totalViews.toLocaleString()}
              </p>
              <p className="text-sm font-medium text-accent mt-1">+15.2%</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Watch Time</p>
              <p className="text-2xl font-bold text-text-primary mt-1">
                {mockAnalytics.totalWatchTime.toLocaleString()}h
              </p>
              <p className="text-sm font-medium text-accent mt-1">+8.4%</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Avg Engagement</p>
              <p className="text-2xl font-bold text-text-primary mt-1">
                {mockAnalytics.avgEngagement}%
              </p>
              <p className="text-sm font-medium text-accent mt-1">+2.1%</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Subscriber Growth</p>
              <p className="text-2xl font-bold text-text-primary mt-1">
                {mockAnalytics.subscriberGrowth}%
              </p>
              <p className="text-sm font-medium text-accent mt-1">+3.2%</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Views Over Time</h2>
          <div className="h-64 bg-bg rounded-lg flex items-center justify-center border border-surface/20">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-text-secondary mx-auto mb-2" />
              <p className="text-text-secondary">Chart visualization would go here</p>
              <p className="text-sm text-text-secondary">Showing growth trend over time</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Engagement Rate</h2>
          <div className="h-64 bg-bg rounded-lg flex items-center justify-center border border-surface/20">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-text-secondary mx-auto mb-2" />
              <p className="text-text-secondary">Engagement analytics chart</p>
              <p className="text-sm text-text-secondary">Tracking user interaction metrics</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Top Performing Videos */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Top Performing Videos</h2>
        <div className="space-y-4">
          {mockAnalytics.topVideos.map((video) => (
            <div key={video.id} className="flex items-center p-4 bg-bg rounded-lg border border-surface/20">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-16 h-16 object-cover rounded-lg mr-4"
              />
              <div className="flex-1">
                <h3 className="font-medium text-text-primary">{video.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-text-secondary mt-1">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {video.views.toLocaleString()} views
                  </span>
                  <span className="flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {video.engagement}% engagement
                  </span>
                </div>
              </div>
              <button className="btn-outline">
                <Play className="w-4 h-4 mr-2" />
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Analytics;