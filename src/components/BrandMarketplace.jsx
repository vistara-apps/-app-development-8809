import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { Store, TrendingUp, Users, DollarSign, Star, Clock, Send } from 'lucide-react'

function BrandMarketplace() {
  const [activeTab, setActiveTab] = useState('opportunities')

  const opportunities = [
    {
      id: 1,
      brand: 'TechCorp',
      title: 'Product Demo Video Campaign',
      budget: '$2,500 - $5,000',
      deadline: '7 days',
      description: 'Create engaging product demonstration videos for our new smartphone line.',
      requirements: ['60-90 second videos', 'Professional quality', 'Tech-savvy audience'],
      rating: 4.8,
      logo: '🏢'
    },
    {
      id: 2,
      brand: 'FashionForward',
      title: 'Social Media Content Series',
      budget: '$1,200 - $2,500',
      deadline: '14 days',
      description: 'Develop a series of short-form content for Instagram and TikTok.',
      requirements: ['15-30 second clips', 'Trendy style', 'Gen Z appeal'],
      rating: 4.6,
      logo: '👗'
    },
    {
      id: 3,
      brand: 'EcoLife',
      title: 'Sustainability Campaign',
      budget: '$3,000 - $6,000',
      deadline: '21 days',
      description: 'Educational content about sustainable living practices.',
      requirements: ['Educational tone', 'Factual content', 'Call-to-action'],
      rating: 4.9,
      logo: '🌱'
    }
  ]

  const earnings = [
    { period: 'This Month', amount: '$2,341', growth: '+25%' },
    { period: 'Last Month', amount: '$1,872', growth: '+12%' },
    { period: 'Total Earnings', amount: '$12,750', growth: '+45%' },
  ]

  const activeProjects = [
    { id: 1, brand: 'TechCorp', title: 'Smartphone Demo', progress: 75, deadline: '3 days' },
    { id: 2, brand: 'FitnessPlus', title: 'Workout Series', progress: 45, deadline: '8 days' },
    { id: 3, brand: 'CookingMaster', title: 'Recipe Videos', progress: 90, deadline: '2 days' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Brand Marketplace</h1>
          <p className="text-text-secondary mt-1">Connect with brands and monetize your content</p>
        </div>
        <Button variant="primary">
          <Send className="w-4 h-4" />
          Submit Proposal
        </Button>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {earnings.map((earning, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">{earning.period}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{earning.amount}</p>
                <p className="text-sm text-accent mt-1">{earning.growth}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface rounded-lg p-1">
        {[
          { id: 'opportunities', label: 'Opportunities', icon: Store },
          { id: 'active', label: 'Active Projects', icon: Clock },
          { id: 'profile', label: 'Creator Profile', icon: Users },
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
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'opportunities' && (
        <div className="space-y-4">
          {opportunities.map((opportunity) => (
            <Card key={opportunity.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex items-start gap-4 flex-1">
                  <div className="text-3xl">{opportunity.logo}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-text-primary">{opportunity.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-accent">
                        <Star className="w-4 h-4 fill-current" />
                        {opportunity.rating}
                      </div>
                    </div>
                    <p className="text-text-secondary mb-3">{opportunity.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {opportunity.requirements.map((req, index) => (
                        <span key={index} className="px-2 py-1 bg-surface rounded text-sm text-text-secondary">
                          {req}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {opportunity.budget}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {opportunity.deadline}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline">Learn More</Button>
                  <Button variant="primary">Apply Now</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeProjects.map((project) => (
            <Card key={project.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{project.title}</h3>
                  <p className="text-text-secondary">{project.brand}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary">Due in {project.deadline}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-text-secondary">Progress</span>
                  <span className="text-text-primary font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">View Details</Button>
                <Button variant="primary" size="sm">Continue Work</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'profile' && (
        <Card className="p-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Creator Profile</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Alex Creator</h3>
                  <p className="text-text-secondary">Video Production Specialist</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 fill-current text-accent" />
                    <span className="text-sm text-text-primary">4.9 (127 reviews)</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-text-primary mb-2">Specializations</h4>
                <div className="flex flex-wrap gap-2">
                  {['Product Demos', 'Explainer Videos', 'Social Media Content', 'Brand Storytelling'].map((spec) => (
                    <span key={spec} className="px-3 py-1 bg-surface rounded-full text-sm text-text-secondary">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-text-primary mb-2">Portfolio Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="aspect-video bg-surface rounded-lg flex items-center justify-center">
                      <span className="text-text-secondary">Video {item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button variant="primary">Update Profile</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default BrandMarketplace