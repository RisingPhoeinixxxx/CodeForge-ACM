import React from 'react';
import Icon from '../../../components/AppIcon';

const MemoryHeatmap = ({ data, title }) => {
  const getIntensityColor = (value) => {
    if (value >= 90) return 'bg-destructive';
    if (value >= 70) return 'bg-warning';
    if (value >= 50) return 'bg-primary';
    if (value >= 30) return 'bg-success';
    return 'bg-muted';
  };

  const getIntensityOpacity = (value) => {
    return `opacity-${Math.min(100, Math.max(20, Math.round(value)))}`;
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground font-headline">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Low</span>
          <div className="flex gap-1">
            {[20, 40, 60, 80, 100]?.map((opacity) => (
              <div
                key={opacity}
                className={`w-4 h-4 bg-primary rounded opacity-${opacity}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">High</span>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        {data?.map((block, index) => (
          <div
            key={index}
            className={`aspect-square rounded ${getIntensityColor(block?.usage)} ${getIntensityOpacity(block?.usage)} hover:scale-110 transition-all duration-200 cursor-pointer relative group`}
            title={`Block ${block?.id}: ${block?.usage}% used`}
          >
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-bold text-white">{block?.usage}%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Icon name="Database" size={16} color="var(--color-primary)" />
          <span className="text-sm text-muted-foreground">Total Blocks: {data?.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Activity" size={16} color="var(--color-success)" />
          <span className="text-sm text-muted-foreground">
            Active: {data?.filter(b => b?.usage > 50)?.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MemoryHeatmap;