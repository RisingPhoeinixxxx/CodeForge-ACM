import React from 'react';
import Icon from '../../../components/AppIcon';

const BottleneckAnalysis = ({ bottleneck }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      case 'info':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const getSeverityBg = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-error/10';
      case 'warning':
        return 'bg-warning/10';
      case 'info':
        return 'bg-primary/10';
      default:
        return 'bg-muted/10';
    }
  };

  return (
    <div className="bg-card rounded-lg p-5 border border-border/20 neon-border">
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getSeverityBg(bottleneck?.severity)}`}>
          <Icon name={bottleneck?.icon} size={20} color={`var(--color-${bottleneck?.severity === 'critical' ? 'error' : bottleneck?.severity === 'warning' ? 'warning' : 'primary'})`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-foreground font-headline">{bottleneck?.component}</h4>
            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getSeverityColor(bottleneck?.severity)} ${getSeverityBg(bottleneck?.severity)}`}>
              {bottleneck?.severity?.toUpperCase()}
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-body">{bottleneck?.issue}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-background/50 rounded p-2">
          <p className="text-xs text-muted-foreground mb-1">Execution Time</p>
          <p className="text-sm font-semibold text-foreground">{bottleneck?.executionTime}ms</p>
        </div>
        <div className="bg-background/50 rounded p-2">
          <p className="text-xs text-muted-foreground mb-1">Memory Usage</p>
          <p className="text-sm font-semibold text-foreground">{bottleneck?.memoryUsage}MB</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon name="Clock" size={14} />
        <span>Detected {bottleneck?.detectedAt}</span>
      </div>
    </div>
  );
};

export default BottleneckAnalysis;