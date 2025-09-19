import React from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { Video, TrendingUp, Users, DollarSign, Play, Clock, Eye } from 'lucide-react'

function Dashboard() {
  const stats = [
    { label: 'Total Videos', value: '24', icon: Video, change: '+12%' },
    { label: 'Views This Month', value: '45.2K', icon: Eye, change: '+18%' },
    { label: 'Active Projects', value: '8', icon: Clock, change: '+3%' },
    { label: 'Revenue', value: '$2,341', icon: DollarSign, change: '+25%' },
  ]

  const recentProjects = [
    { id: 1, name: 'Product Launch Video', status: 'Completed', progress: 100, thumbnail: '🎬' },
    { id: 2, name: 'Brand Story Campaign', status: 'In Progress', progress: 75, thumbnail: '📱' },
    { id: 3, name: 'Tutorial Series', status: 'In Progress', progress: 45, thumbnail: '🎓' },
    { id: 4, name: 'Social Media Reels', status: 'Draft', progress: 20, thumbnail: '📹' },
  ]

  const templates = [
    { id: 1, name: 'Product Demo', category: 'Marketing', thumbnail: '🛍️' },
    { id: 2, name: 'Explainer Video', category: 'Education', thumbnail: '💡' },
    { id: 3, name: 'Social Media Ad', category: 'Advertising', thumbnail: '📢' },
    { id: 4, name: 'Testimonial', category: 'Social Proof', thumbnail: '⭐' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome back!</h1>
          <p className="text-text-secondary mt-1">Here's what's happening with your video projects today.</p>
        </div>
        <Button variant="primary" className="w-full sm:w-auto">
          Create New Video
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                  <p className="text-sm text-accent mt-1">{stat.change}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Recent Projects</h2>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div key={project.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-bg transition-colors">
                <div className="text-2xl">{project.thumbnail}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate">{project.name}</h3>
                  <p className="text-sm text-text-secondary">{project.status}</p>
                  <div className="w-full bg-surface rounded-full h-2 mt-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Play className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Start Templates */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Quick Start Templates</h2>
            <Button variant="outline" size="sm">Browse All</Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {templates.map((template) => (
              <div 
                key={template.id} 
                className="p-4 rounded-lg border border-surface/50 hover:border-primary/50 transition-colors cursor-pointer group"
              >
                <div className="text-3xl mb-3">{template.thumbnail}</div>
                <h3 className="font-medium text-text-primary group-hover:text-primary transition-colors">
                  {template.name}
                </h3>
                <p className="text-sm text-text-secondary">{template.category}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="primary" className="h-16 flex-col">
            <Video className="w-6 h-6 mb-1" />
            Generate Video
          </Button>
          <Button variant="secondary" className="h-16 flex-col">
            <Users className="w-6 h-6 mb-1" />
            Invite Team
          </Button>
          <Button variant="secondary" className="h-16 flex-col">
            <TrendingUp className="w-6 h-6 mb-1" />
            View Analytics
          </Button>
          <Button variant="secondary" className="h-16 flex-col">
            <DollarSign className="w-6 h-6 mb-1" />
            Marketplace
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard