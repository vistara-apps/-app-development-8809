import React, { useState } from 'react';
import { Sparkles, Upload, FileText, Settings, Play, Download } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function VideoGenerator() {
  const [activeTab, setActiveTab] = useState('text-to-video');
  const [prompt, setPrompt] = useState('');
  const [script, setScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState(null);
  const [paid, setPaid] = useState(false);
  
  const { createSession } = usePaymentContext();

  const handleGenerate = async () => {
    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }
    
    setIsGenerating(true);
    
    // Simulate AI video generation
    setTimeout(() => {
      setGeneratedVideo({
        id: Date.now(),
        title: 'Generated Video',
        url: 'https://example.com/video.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=225&fit=crop',
        duration: '1:30'
      });
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
          <Sparkles className="w-8 h-8 text-accent mr-3" />
          AI Video Generator
        </h1>
        <p className="text-text-secondary">
          Transform your ideas into professional videos using cutting-edge AI technology.
        </p>
      </div>
      
      {/* Generation Tabs */}
      <div className="card">
        <div className="flex flex-wrap gap-2 mb-6 border-b border-surface/20 pb-4">
          {[
            { id: 'text-to-video', label: 'Text to Video', icon: FileText },
            { id: 'script-to-video', label: 'Script to Video', icon: Upload },
            { id: 'storyboard', label: 'AI Storyboard', icon: Settings },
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
        
        {/* Text to Video */}
        {activeTab === 'text-to-video' && (
          <div className="space-y-6">
            <div>
              <label className="block text-text-primary font-medium mb-2">
                Describe your video
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A futuristic city at sunset with flying cars and neon lights..."
                className="w-full h-32 px-4 py-3 bg-bg border border-surface/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 resize-none"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-text-primary font-medium mb-2">Style</label>
                <select className="w-full px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50">
                  <option>Cinematic</option>
                  <option>Cartoon</option>
                  <option>Realistic</option>
                  <option>Abstract</option>
                </select>
              </div>
              <div>
                <label className="block text-text-primary font-medium mb-2">Duration</label>
                <select className="w-full px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50">
                  <option>15 seconds</option>
                  <option>30 seconds</option>
                  <option>1 minute</option>
                  <option>2 minutes</option>
                </select>
              </div>
              <div>
                <label className="block text-text-primary font-medium mb-2">Quality</label>
                <select className="w-full px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50">
                  <option>720p</option>
                  <option>1080p</option>
                  <option>4K</option>
                </select>
              </div>
            </div>
          </div>
        )}
        
        {/* Script to Video */}
        {activeTab === 'script-to-video' && (
          <div className="space-y-6">
            <div>
              <label className="block text-text-primary font-medium mb-2">
                Upload or paste your script
              </label>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="Scene 1: Interior - Modern Office - Day
The camera pans across a sleek, modern office space..."
                className="w-full h-40 px-4 py-3 bg-bg border border-surface/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 resize-none"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-primary font-medium mb-2">Voice</label>
                <select className="w-full px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50">
                  <option>Professional Male</option>
                  <option>Professional Female</option>
                  <option>Friendly Male</option>
                  <option>Friendly Female</option>
                  <option>Clone My Voice</option>
                </select>
              </div>
              <div>
                <label className="block text-text-primary font-medium mb-2">Pace</label>
                <select className="w-full px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50">
                  <option>Slow</option>
                  <option>Normal</option>
                  <option>Fast</option>
                </select>
              </div>
            </div>
          </div>
        )}
        
        {/* AI Storyboard */}
        {activeTab === 'storyboard' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <Settings className="w-16 h-16 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                AI Storyboard Generator
              </h3>
              <p className="text-text-secondary mb-6">
                Upload your script and let AI create a visual storyboard for your video.
              </p>
              <button className="btn-primary">
                Upload Script
              </button>
            </div>
          </div>
        )}
        
        {/* Generate Button */}
        <div className="pt-6 border-t border-surface/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-text-secondary">
              {!paid && (
                <span className="text-accent font-medium">
                  💳 $0.001 per generation
                </span>
              )}
              {paid && (
                <span className="text-accent font-medium">
                  ✅ Payment confirmed
                </span>
              )}
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || (!prompt && !script)}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Video
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Generated Video */}
      {generatedVideo && (
        <div className="card animate-slide-in">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Generated Video</h2>
          <div className="bg-bg rounded-lg p-4">
            <div className="aspect-video bg-surface rounded-lg mb-4 flex items-center justify-center">
              <img 
                src={generatedVideo.thumbnail} 
                alt={generatedVideo.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-text-primary">{generatedVideo.title}</h3>
                <p className="text-sm text-text-secondary">Duration: {generatedVideo.duration}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="btn-outline">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </button>
                <button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoGenerator;