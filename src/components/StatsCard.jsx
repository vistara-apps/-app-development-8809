import React from 'react';

function StatsCard({ title, value, icon: Icon, trend, color }) {
  const colorClass = color === 'accent' ? 'text-accent' : 'text-primary';
  const bgClass = color === 'accent' ? 'bg-accent/10' : 'bg-primary/10';
  
  return (
    <div className="card hover:shadow-lg transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-text-secondary text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          {trend && (
            <p className={`text-sm font-medium mt-1 ${colorClass}`}>
              {trend}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 ${bgClass} rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${colorClass}`} />
        </div>
      </div>
    </div>
  );
}

export default StatsCard;