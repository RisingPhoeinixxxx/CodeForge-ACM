import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemMetricsCard = ({ title, value, unit, status, trend, icon, description }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'operational':
        return 'text-success';
      case 'degraded':
        return 'text-warning';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getTrendIcon = () => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect transition-all duration-300 hover:glow-effect-strong">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center glow-effect">
            <Icon name={icon} size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground font-body">{title}</h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-foreground font-headline">{value}</span>
              <span className="text-sm text-muted-foreground">{unit}</span>
            </div>
          </div>
        </div>
        <div className={`flex items-center gap-1 ${getStatusColor()}`}>
          <Icon name={getTrendIcon()} size={16} />
          <span className="text-xs font-medium">{Math.abs(trend)}%</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{description}</p>
        <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor()} bg-current/10`}>
          {status}
        </div>
      </div>
    </div>
  );
};

export default SystemMetricsCard;