import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { Users, MessageCircle, UserPlus, Clock, CheckCircle, AlertCircle, Send } from 'lucide-react'

function Collaboration() {
  const [activeTab, setActiveTab] = useState('projects')
  const [newComment, setNewComment] = useState('')

  const collaborativeProjects = [
    {
      id: 1,
      name: 'Brand Campaign Video',
      members: [
        { name: 'Alex', role: 'Creator', avatar: '👤', status: 'online' },
        { name: 'Sarah', role: 'Editor', avatar: '👩', status: 'online' },
        { name: 'Mike', role: 'Client', avatar: '👨', status: 'offline' },
      ],
      status: 'In Review',
      lastActivity: '2 hours ago',
      comments: 12
    },
    {
      id: 2,
      name: 'Product Demo Series',
      members: [
        { name: 'Alex', role: 'Creator', avatar: '👤', status: 'online' },
        { name: 'Emma', role: 'Designer', avatar: '👩‍🎨', status: 'online' },
        { name: 'John', role: 'Producer', avatar: '👨‍💼', status: 'online' },
      ],
      status: 'In Progress',
      lastActivity: '30 minutes ago',
      comments: 8
    }
  ]

  const recentComments = [
    {
      id: 1,
      author: 'Sarah',
      avatar: '👩',
      comment: 'The intro sequence looks great! Could we adjust the timing on the logo reveal?',
      timestamp: '2 hours ago',
      project: 'Brand Campaign Video'
    },
    {
      id: 2,
      author: 'Mike',
      avatar: '👨',
      comment: 'Love the overall direction. The brand colors need to be more prominent throughout.',
      timestamp: '3 hours ago',
      project: 'Brand Campaign Video'
    },
    {
      id: 3,
      author: 'Emma',
      avatar: '👩‍🎨',
      comment: 'Updated the graphics package. Ready for review!',
      timestamp: '5 hours ago',
      project: 'Product Demo Series'
    }
  ]

  const teamMembers = [
    { name: 'Sarah Johnson', role: 'Video Editor', avatar: '👩', status: 'online', projects: 3 },
    { name: 'Mike Chen', role: 'Client Manager', avatar: '👨', status: 'offline', projects: 2 },
    { name: 'Emma Davis', role: 'Motion Designer', avatar: '👩‍🎨', status: 'online', projects: 4 },
    { name: 'John Smith', role: 'Producer', avatar: '👨‍💼', status: 'online', projects: 1 },
  ]

  const pendingApprovals = [
    { id: 1, title: 'Final Cut - Brand Campaign', submittedBy: 'Alex', timeAgo: '2 hours ago' },
    { id: 2, title: 'Color Correction - Product Demo', submittedBy: 'Sarah', timeAgo: '4 hours ago' },
    { id: 3, title: 'Audio Mix - Tutorial Video', submittedBy: 'Emma', timeAgo: '1 day ago' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Team Collaboration</h1>
          <p className="text-text-secondary mt-1">Work together on video projects and manage feedback</p>
        </div>
        <Button variant="primary">
          <UserPlus className="w-4 h-4" />
          Invite Team Member
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface rounded-lg p-1">
        {[
          { id: 'projects', label: 'Active Projects', icon: Users },
          { id: 'comments', label: 'Recent Comments', icon: MessageCircle },
          { id: 'team', label: 'Team Members', icon: Users },
          { id: 'approvals', label: 'Pending Approvals', icon: Clock },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          {collaborativeProjects.map((project) => (
            <Card key={project.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-lg font-semibold text-text-primary">{project.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'In Progress' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {project.lastActivity}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {project.comments} comments
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-text-secondary">Team:</span>
                    <div className="flex items-center gap-2">
                      {project.members.map((member, index) => (
                        <div key={index} className="flex items-center gap-1">
                          <span className="text-lg">{member.avatar}</span>
                          <span className="text-sm text-text-primary">{member.name}</span>
                          <div className={`w-2 h-2 rounded-full ${
                            member.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                          }`} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline">View Project</Button>
                  <Button variant="primary">Add Comment</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'comments' && (
        <div className="space-y-4">
          {/* New Comment Input */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Add New Comment</h3>
            <div className="space-y-4">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your feedback or ask a question..."
                className="w-full h-24 p-3 bg-bg border border-surface rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
              />
              <div className="flex gap-2">
                <Button variant="primary" disabled={!newComment.trim()}>
                  <Send className="w-4 h-4" />
                  Post Comment
                </Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </div>
          </Card>

          {/* Recent Comments */}
          {recentComments.map((comment) => (
            <Card key={comment.id} className="p-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">{comment.avatar}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-text-primary">{comment.author}</h4>
                    <span className="text-sm text-text-secondary">•</span>
                    <span className="text-sm text-text-secondary">{comment.timestamp}</span>
                    <span className="text-sm text-text-secondary">•</span>
                    <span className="text-sm text-accent">{comment.project}</span>
                  </div>
                  <p className="text-text-primary">{comment.comment}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'team' && (
        <div className="space-y-4">
          {teamMembers.map((member, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <span className="text-3xl">{member.avatar}</span>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-surface ${
                      member.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{member.name}</h3>
                    <p className="text-text-secondary">{member.role}</p>
                    <p className="text-sm text-text-secondary">{member.projects} active projects</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">Remove</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'approvals' && (
        <div className="space-y-4">
          {pendingApprovals.map((approval) => (
            <Card key={approval.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-100 dark:bg-yellow-900 p-2 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{approval.title}</h3>
                    <p className="text-text-secondary">Submitted by {approval.submittedBy} • {approval.timeAgo}</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Preview</Button>
                  <Button variant="destructive" size="sm">Reject</Button>
                  <Button variant="primary" size="sm">
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Collaboration