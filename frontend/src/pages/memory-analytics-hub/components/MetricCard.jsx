import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ title, value, unit, trend, trendValue, icon, color, description }) => {
  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-destructive';
    return 'text-muted-foreground';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect hover:glow-effect-strong transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-${color}/10 flex items-center justify-center glow-effect`}>
          <Icon name={icon} size={24} color={`var(--color-${color})`} />
        </div>
        <div className={`flex items-center gap-1 ${getTrendColor()}`}>
          <Icon name={getTrendIcon()} size={16} />
          <span className="text-sm font-semibold">{trendValue}</span>
        </div>
      </div>
      <h3 className="text-sm text-muted-foreground mb-2 font-body">{title}</h3>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-foreground font-headline">{value}</span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
      {description && (
        <p className="text-xs text-muted-foreground font-body">{description}</p>
      )}
    </div>
  );
};

export default MetricCard;