import React from 'react';
import { Play, Clock, Users, MoreVertical } from 'lucide-react';

function ProjectCard({ project }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'in-progress':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'draft':
        return 'bg-surface text-text-secondary border-surface/20';
      default:
        return 'bg-surface text-text-secondary border-surface/20';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'draft':
        return 'Draft';
      default:
        return status;
    }
  };

  return (
    <div className="bg-surface rounded-lg overflow-hidden hover:bg-surface/80 transition-all duration-200 group border border-surface/20">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-bg overflow-hidden">
        <img 
          src={project.thumbnail} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <Play className="w-5 h-5 text-white ml-1" />
          </button>
        </div>
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded text-xs font-medium border ${getStatusColor(project.status)}`}>
          {getStatusText(project.status)}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-text-primary group-hover:text-accent transition-colors truncate pr-2">
            {project.title}
          </h3>
          <button className="text-text-secondary hover:text-text-primary p-1 -m-1">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {project.duration}
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {project.collaborators}
            </div>
          </div>
          <span>{new Date(project.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;