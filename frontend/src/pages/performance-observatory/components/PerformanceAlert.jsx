import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceAlert = ({ alert }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bg: 'bg-error/10',
          border: 'border-error/40',
          text: 'text-error',
          icon: 'AlertTriangle'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10',
          border: 'border-warning/40',
          text: 'text-warning',
          icon: 'AlertCircle'
        };
      case 'info':
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/40',
          text: 'text-primary',
          icon: 'Info'
        };
      default:
        return {
          bg: 'bg-muted/10',
          border: 'border-border/40',
          text: 'text-muted-foreground',
          icon: 'Bell'
        };
    }
  };

  const config = getSeverityConfig(alert?.severity);

  return (
    <div className={`rounded-lg p-4 border ${config?.bg} ${config?.border} transition-all duration-300`}>
      <div className="flex items-start gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${config?.bg}`}>
          <Icon name={config?.icon} size={18} className={config?.text} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className={`text-sm font-semibold ${config?.text} font-headline`}>{alert?.title}</h4>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{alert?.timestamp}</span>
          </div>
          <p className="text-sm text-foreground mb-2">{alert?.message}</p>
          {isExpanded && (
            <div className="space-y-2 mb-3">
              <div className="bg-background/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-2">Diagnostic Information:</p>
                <pre className="text-xs text-foreground font-mono overflow-x-auto">{alert?.diagnostics}</pre>
              </div>
              {alert?.recommendations && (
                <div className="bg-background/50 rounded p-3">
                  <p className="text-xs text-muted-foreground mb-2">Recommendations:</p>
                  <ul className="space-y-1">
                    {alert?.recommendations?.map((rec, index) => (
                      <li key={index} className="text-xs text-foreground flex items-start gap-2">
                        <Icon name="ChevronRight" size={12} className="mt-0.5 text-primary" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              iconPosition="right"
            >
              {isExpanded ? 'Show Less' : 'Show More'}
            </Button>
            <Button variant="ghost" size="xs" iconName="X" iconPosition="left">
              Dismiss
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAlert;