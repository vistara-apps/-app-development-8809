import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { LinearProgress } from './ui/ProgressIndicator'
import { Wand2, Upload, Mic, Type, Image, Download, Play } from 'lucide-react'

function VideoGenerator() {
  const [generationStep, setGenerationStep] = useState('input') // input, generating, preview
  const [prompt, setPrompt] = useState('')
  const [progress, setProgress] = useState(0)
  const [selectedStyle, setSelectedStyle] = useState('professional')

  const styles = [
    { id: 'professional', name: 'Professional', description: 'Clean, corporate look' },
    { id: 'creative', name: 'Creative', description: 'Bold, artistic style' },
    { id: 'minimal', name: 'Minimal', description: 'Simple, elegant design' },
    { id: 'dynamic', name: 'Dynamic', description: 'High-energy, motion-heavy' },
  ]

  const handleGenerate = () => {
    if (!prompt.trim()) return
    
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
        return prev + Math.random() * 15
      })
    }, 500)
  }

  const generationSteps = [
    'Analyzing your prompt...',
    'Generating storyboard...',
    'Creating video scenes...',
    'Adding AI voiceover...',
    'Finalizing video...'
  ]

  const currentStepIndex = Math.floor(progress / 20)

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Video Generator</h1>
        <p className="text-text-secondary">Transform your ideas into professional videos with AI</p>
      </div>

      {generationStep === 'input' && (
        <div className="space-y-6">
          {/* Prompt Input */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Describe Your Video</h2>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to create. For example: 'Create a product demo video for a new smartphone, highlighting its camera features and sleek design. The tone should be modern and exciting.'"
              className="w-full h-32 p-4 bg-bg border border-surface rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder-text-secondary"
            />
            
            <div className="flex flex-wrap gap-2 mt-4">
              <Button variant="outline" size="sm">
                <Type className="w-4 h-4" />
                Add Script
              </Button>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4" />
                Upload Assets
              </Button>
              <Button variant="outline" size="sm">
                <Mic className="w-4 h-4" />
                Voice Clone
              </Button>
            </div>
          </Card>

          {/* Style Selection */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Style</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {styles.map((style) => (
                <div
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedStyle === style.id
                      ? 'border-primary bg-primary/10'
                      : 'border-surface/50 hover:border-surface'
                  }`}
                >
                  <h3 className="font-medium text-text-primary">{style.name}</h3>
                  <p className="text-sm text-text-secondary mt-1">{style.description}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Generate Button */}
          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleGenerate}
              disabled={!prompt.trim()}
              className="px-8"
            >
              <Wand2 className="w-5 h-5" />
              Generate Video
            </Button>
          </div>
        </div>
      )}

      {generationStep === 'generating' && (
        <Card className="p-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Wand2 className="w-8 h-8 text-primary animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-semibold text-text-primary mb-2">Generating Your Video</h2>
            <p className="text-text-secondary mb-6">
              {generationSteps[currentStepIndex] || 'Processing...'}
            </p>
            
            <LinearProgress value={progress} className="mb-4" />
            <p className="text-sm text-text-secondary">{Math.round(progress)}% complete</p>
          </div>
        </Card>
      )}

      {generationStep === 'preview' && (
        <div className="space-y-6">
          {/* Video Preview */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Generated Video</h2>
            <div className="aspect-video bg-bg rounded-lg flex items-center justify-center border border-surface/50">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-10 h-10 text-primary" />
                </div>
                <p className="text-text-secondary">Video preview will appear here</p>
                <p className="text-sm text-text-secondary mt-1">Duration: 1:24</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-4">
              <Button variant="primary">
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button variant="secondary">
                <Image className="w-4 h-4" />
                Edit Scenes
              </Button>
              <Button variant="outline">
                Regenerate
              </Button>
            </div>
          </Card>

          {/* Generated Scenes */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Generated Scenes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((scene) => (
                <div key={scene} className="bg-bg rounded-lg p-4 border border-surface/50">
                  <div className="aspect-video bg-surface rounded mb-2 flex items-center justify-center">
                    <span className="text-text-secondary text-sm">Scene {scene}</span>
                  </div>
                  <p className="text-sm text-text-secondary">0:{(scene * 12).toString().padStart(2, '0')}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default VideoGenerator