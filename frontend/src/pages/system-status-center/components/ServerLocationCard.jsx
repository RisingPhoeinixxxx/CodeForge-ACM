import React from 'react';
import Icon from '../../../components/AppIcon';

const ServerLocationCard = ({ region, location, status, latency, uptime, load, connections }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'operational':
        return 'bg-success';
      case 'degraded':
        return 'bg-warning';
      case 'down':
        return 'bg-destructive';
      default:
        return 'bg-muted';
    }
  };

  const getLoadColor = () => {
    if (load < 50) return 'text-success';
    if (load < 80) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect transition-all duration-300 hover:glow-effect-strong">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor()} pulse-animation`}></div>
          <div>
            <h3 className="text-lg font-bold text-foreground font-headline">{region}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <Icon name="MapPin" size={14} />
              {location}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary font-headline">{latency}ms</div>
          <p className="text-xs text-muted-foreground">latency</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/20">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Uptime</p>
          <p className="text-sm font-bold text-success">{uptime}%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Load</p>
          <p className={`text-sm font-bold ${getLoadColor()}`}>{load}%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Connections</p>
          <p className="text-sm font-bold text-foreground">{connections}</p>
        </div>
      </div>
    </div>
  );
};

export default ServerLocationCard;