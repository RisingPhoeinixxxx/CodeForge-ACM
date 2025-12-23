import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceMetricCard = ({ metric }) => {
  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = (trend, isPositive) => {
    if (trend === 0) return 'text-muted-foreground';
    if (isPositive) {
      return trend > 0 ? 'text-success' : 'text-error';
    }
    return trend > 0 ? 'text-error' : 'text-success';
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border/20 neon-border transition-all duration-300 hover:border-primary/40 glow-effect">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric?.bgColor}`}>
          <Icon name={metric?.icon} size={24} color={metric?.iconColor} />
        </div>
        <div className={`flex items-center gap-1 ${getTrendColor(metric?.trend, metric?.isPositiveTrend)}`}>
          <Icon name={getTrendIcon(metric?.trend)} size={16} />
          <span className="text-sm font-semibold">{Math.abs(metric?.trend)}%</span>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-1 font-headline">{metric?.value}</h3>
      <p className="text-sm text-muted-foreground font-body">{metric?.label}</p>
      <div className="mt-4 pt-4 border-t border-border/10">
        <p className="text-xs text-muted-foreground">{metric?.description}</p>
      </div>
    </div>
  );
};

export default PerformanceMetricCard;