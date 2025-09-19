import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { LinearProgress } from './ui/ProgressIndicator'
import { Storyboard as StoryboardIcon, Plus, Edit, Trash2, Play, Download, Wand2 } from 'lucide-react'

function Storyboard() {
  const [script, setScript] = useState('')
  const [generationStep, setGenerationStep] = useState('input') // input, generating, preview
  const [progress, setProgress] = useState(0)

  const scenes = [
    {
      id: 1,
      title: 'Opening Scene',
      description: 'Hero shot of the product with dramatic lighting',
      duration: '0:00 - 0:05',
      notes: 'Use close-up macro lens, golden hour lighting',
      thumbnail: '🎬'
    },
    {
      id: 2,
      title: 'Feature Showcase',
      description: 'Animated breakdown of key product features',
      duration: '0:05 - 0:20',
      notes: 'Smooth transitions between feature highlights',
      thumbnail: '⚡'
    },
    {
      id: 3,
      title: 'Usage Demonstration',
      description: 'Real person using the product in natural setting',
      duration: '0:20 - 0:40',
      notes: 'Lifestyle setting, natural interactions',
      thumbnail: '👤'
    },
    {
      id: 4,
      title: 'Call to Action',
      description: 'Brand logo and purchase information',
      duration: '0:40 - 0:50',
      notes: 'Clean, minimal design with clear CTA',
      thumbnail: '🎯'
    }
  ]

  const templates = [
    { id: 1, name: 'Product Launch', scenes: 6, duration: '60s', thumbnail: '🚀' },
    { id: 2, name: 'Explainer Video', scenes: 8, duration: '90s', thumbnail: '💡' },
    { id: 3, name: 'Social Media Ad', scenes: 4, duration: '30s', thumbnail: '📱' },
    { id: 4, name: 'Testimonial', scenes: 5, duration: '45s', thumbnail: '⭐' },
  ]

  const handleGenerateStoryboard = () => {
    if (!script.trim()) return
    
    setGenerationStep('generating')
    setProgress(0)
    
    // Simulate AI generation progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setGenerationStep('preview')
          return 100
        }
        return prev + Math.random() * 20
      })
    }, 500)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Storyboarding</h1>
        <p className="text-text-secondary">Generate visual storyboards from your scripts with AI</p>
      </div>

      {generationStep === 'input' && (
        <div className="space-y-6">
          {/* Script Input */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Upload Your Script</h2>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Paste your video script here, or describe the story you want to tell. The AI will analyze your content and generate a visual storyboard with scene breakdowns, shot suggestions, and timing recommendations."
              className="w-full h-40 p-4 bg-bg border border-surface rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
            />
            
            <div className="flex gap-3 mt-4">
              <Button variant="primary" onClick={handleGenerateStoryboard} disabled={!script.trim()}>
                <Wand2 className="w-4 h-4" />
                Generate Storyboard
              </Button>
              <Button variant="outline">
                Upload Script File
              </Button>
            </div>
          </Card>

          {/* Templates */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Or Start with a Template</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="p-4 rounded-lg border border-surface/50 hover:border-primary/50 transition-colors cursor-pointer group"
                >
                  <div className="text-3xl mb-3">{template.thumbnail}</div>
                  <h3 className="font-medium text-text-primary group-hover:text-primary transition-colors">
                    {template.name}
                  </h3>
                  <div className="text-sm text-text-secondary mt-1">
                    <p>{template.scenes} scenes • {template.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {generationStep === 'generating' && (
        <Card className="p-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <StoryboardIcon className="w-8 h-8 text-primary animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-semibold text-text-primary mb-2">Creating Your Storyboard</h2>
            <p className="text-text-secondary mb-6">
              Analyzing script structure and generating visual scenes...
            </p>
            
            <LinearProgress value={progress} className="mb-4" />
            <p className="text-sm text-text-secondary">{Math.round(progress)}% complete</p>
          </div>
        </Card>
      )}

      {generationStep === 'preview' && (
        <div className="space-y-6">
          {/* Storyboard Overview */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Generated Storyboard</h2>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
                <Button variant="primary">
                  <Play className="w-4 h-4" />
                  Generate Video
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <p className="text-sm text-text-secondary">Total Duration</p>
                <p className="text-lg font-semibold text-text-primary">0:50</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-text-secondary">Total Scenes</p>
                <p className="text-lg font-semibold text-text-primary">{scenes.length}</p>
              </div>
            </div>
          </Card>

          {/* Scene Breakdown */}
          <div className="space-y-4">
            {scenes.map((scene, index) => (
              <Card key={scene.id} className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="lg:w-1/3">
                    <div className="aspect-video bg-surface rounded-lg flex items-center justify-center text-4xl mb-4">
                      {scene.thumbnail}
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-text-secondary">Scene {index + 1}</p>
                      <p className="text-sm font-medium text-text-primary">{scene.duration}</p>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{scene.title}</h3>
                    <p className="text-text-primary mb-4">{scene.description}</p>
                    
                    <div className="bg-bg rounded-lg p-3 mb-4">
                      <h4 className="text-sm font-medium text-text-primary mb-1">Director's Notes</h4>
                      <p className="text-sm text-text-secondary">{scene.notes}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="w-3 h-3" />
                        Edit Scene
                      </Button>
                      <Button variant="outline" size="sm">
                        <Plus className="w-3 h-3" />
                        Add Shot
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Add New Scene */}
          <Card className="p-6 border-dashed">
            <div className="text-center">
              <Plus className="w-8 h-8 text-text-secondary mx-auto mb-2" />
              <h3 className="text-lg font-medium text-text-primary mb-1">Add New Scene</h3>
              <p className="text-text-secondary mb-4">Create additional scenes for your storyboard</p>
              <Button variant="outline">Add Scene</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Storyboard