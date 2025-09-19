import React, { useState } from 'react';
import { Users, Plus, MessageCircle, FileText, Clock, CheckCircle } from 'lucide-react';

const mockTeamMembers = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Video Editor",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5c5?w=40&h=40&fit=crop&crop=face",
    status: "online",
    lastActive: "Active now"
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    role: "Motion Designer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    status: "away",
    lastActive: "2 hours ago"
  },
  {
    id: 3,
    name: "Emily Johnson",
    role: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    status: "offline",
    lastActive: "Yesterday"
  }
];

const mockProjects = [
  {
    id: 1,
    name: "Product Launch Campaign",
    status: "in-review",
    assignee: "Sarah Chen",
    dueDate: "2024-01-20",
    comments: 5
  },
  {
    id: 2,
    name: "Social Media Series",
    status: "in-progress",
    assignee: "Mike Rodriguez",
    dueDate: "2024-01-25",
    comments: 12
  }
];

function Collaboration() {
  const [activeTab, setActiveTab] = useState('team');

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'bg-accent';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-surface';
      case 'completed':
        return 'bg-accent';
      case 'in-progress':
        return 'bg-primary';
      case 'in-review':
        return 'bg-yellow-500';
      default:
        return 'bg-surface';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
          <Users className="w-8 h-8 text-accent mr-3" />
          Team Collaboration
        </h1>
        <p className="text-text-secondary">
          Manage your team, track project progress, and collaborate in real-time.
        </p>
      </div>
      
      {/* Tabs */}
      <div className="card">
        <div className="flex space-x-4 border-b border-surface/20 pb-4 mb-6">
          {[
            { id: 'team', label: 'Team Members', icon: Users },
            { id: 'projects', label: 'Active Projects', icon: FileText },
            { id: 'messages', label: 'Messages', icon: MessageCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-accent/20 text-accent border border-accent/30'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>
        
        {/* Team Members */}
        {activeTab === 'team' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Team Members</h2>
              <button className="btn-primary flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Invite Member
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mockTeamMembers.map((member) => (
                <div key={member.id} className="flex items-center p-4 bg-bg rounded-lg border border-surface/20">
                  <div className="relative">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(member.status)} rounded-full border-2 border-bg`} />
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="font-medium text-text-primary">{member.name}</h3>
                    <p className="text-sm text-text-secondary">{member.role}</p>
                    <p className="text-xs text-text-secondary">{member.lastActive}</p>
                  </div>
                  <button className="btn-outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Active Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Active Projects</h2>
              <button className="btn-primary flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </button>
            </div>
            
            <div className="space-y-4">
              {mockProjects.map((project) => (
                <div key={project.id} className="p-4 bg-bg rounded-lg border border-surface/20">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">{project.name}</h3>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      project.status === 'in-review' ? 'bg-yellow-500/20 text-yellow-400' :
                      project.status === 'in-progress' ? 'bg-primary/20 text-primary' :
                      'bg-accent/20 text-accent'
                    }`}>
                      {project.status.replace('-', ' ')}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {project.assignee}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Due {new Date(project.dueDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {project.comments} comments
                      </span>
                    </div>
                    <button className="btn-outline">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Messages */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-text-primary">Recent Messages</h2>
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No messages yet</h3>
              <p className="text-text-secondary mb-6">
                Start collaborating with your team by sending a message.
              </p>
              <button className="btn-primary">
                Start Conversation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Collaboration;