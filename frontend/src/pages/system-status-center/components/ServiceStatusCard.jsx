import React from 'react';
import Icon from '../../../components/AppIcon';

const ServiceStatusCard = ({ name, status, description, lastChecked, responseTime, icon }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'operational':
        return {
          color: 'text-success',
          bg: 'bg-success/10',
          icon: 'CheckCircle2',
          label: 'Operational'
        };
      case 'degraded':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          icon: 'AlertTriangle',
          label: 'Degraded'
        };
      case 'down':
        return {
          color: 'text-destructive',
          bg: 'bg-destructive/10',
          icon: 'XCircle',
          label: 'Down'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/10',
          icon: 'HelpCircle',
          label: 'Unknown'
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect transition-all duration-300 hover:glow-effect-strong">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name={icon} size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground font-headline">{name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${statusConfig?.bg}`}>
          <Icon name={statusConfig?.icon} size={16} className={statusConfig?.color} />
          <span className={`text-xs font-medium ${statusConfig?.color}`}>{statusConfig?.label}</span>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border/20">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>Last checked: {lastChecked}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Zap" size={14} color="var(--color-primary)" />
          <span className="text-xs font-medium text-primary">{responseTime}ms</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceStatusCard;