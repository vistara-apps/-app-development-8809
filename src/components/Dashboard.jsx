import React from 'react';
import { Plus, Play, Clock, TrendingUp, Users, Video } from 'lucide-react';
import ProjectCard from './ProjectCard';
import StatsCard from './StatsCard';

const mockProjects = [
  {
    id: 1,
    title: "Product Launch Video",
    status: "in-progress",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=225&fit=crop",
    createdAt: "2024-01-15",
    duration: "2:30",
    collaborators: 3
  },
  {
    id: 2,
    title: "Brand Story Campaign",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=225&fit=crop",
    createdAt: "2024-01-10",
    duration: "1:45",
    collaborators: 2
  },
  {
    id: 3,
    title: "Social Media Reel",
    status: "draft",
    thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=225&fit=crop",
    createdAt: "2024-01-12",
    duration: "0:30",
    collaborators: 1
  }
];

function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Welcome back, Creator! 👋
        </h1>
        <p className="text-text-secondary">
          Ready to create amazing videos with AI? Let's make something incredible today.
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Total Videos"
          value="24"
          icon={Video}
          trend="+12%"
          color="accent"
        />
        <StatsCard
          title="Watch Time"
          value="1.2K hrs"
          icon={Clock}
          trend="+8%"
          color="primary"
        />
        <StatsCard
          title="Engagement"
          value="85%"
          icon={TrendingUp}
          trend="+15%"
          color="accent"
        />
        <StatsCard
          title="Collaborators"
          value="12"
          icon={Users}
          trend="+3"
          color="primary"
        />
      </div>
      
      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="flex items-center p-4 bg-accent/10 border border-accent/20 rounded-lg hover:bg-accent/20 transition-colors duration-200 group">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-accent/30 transition-colors">
              <Plus className="w-6 h-6 text-accent" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-text-primary">Create New Video</h3>
              <p className="text-sm text-text-secondary">Start with AI generation</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors duration-200 group">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary/30 transition-colors">
              <Play className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-text-primary">Browse Templates</h3>
              <p className="text-sm text-text-secondary">Quick start options</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 bg-surface border border-surface/20 rounded-lg hover:bg-surface/80 transition-colors duration-200 group">
            <div className="w-12 h-12 bg-surface/50 rounded-lg flex items-center justify-center mr-4 group-hover:bg-surface/70 transition-colors">
              <Users className="w-6 h-6 text-text-primary" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-text-primary">Invite Team</h3>
              <p className="text-sm text-text-secondary">Collaborate on projects</p>
            </div>
          </button>
        </div>
      </div>
      
      {/* Recent Projects */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Recent Projects</h2>
          <button className="text-accent hover:text-accent/80 font-medium text-sm">
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {mockProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;