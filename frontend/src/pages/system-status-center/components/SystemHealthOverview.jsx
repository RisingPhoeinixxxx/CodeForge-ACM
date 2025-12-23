import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemHealthOverview = ({ overallStatus, lastUpdated, activeIncidents, scheduledMaintenance }) => {
  const getStatusConfig = () => {
    switch (overallStatus) {
      case 'operational':
        return {
          color: 'text-success',
          bg: 'bg-success/10',
          icon: 'CheckCircle2',
          label: 'All Systems Operational',
          description: 'All services are running smoothly with no reported issues'
        };
      case 'degraded':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          icon: 'AlertTriangle',
          label: 'Degraded Performance',
          description: 'Some services are experiencing reduced performance'
        };
      case 'down':
        return {
          color: 'text-destructive',
          bg: 'bg-destructive/10',
          icon: 'XCircle',
          label: 'System Outage',
          description: 'Critical services are currently unavailable'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/10',
          icon: 'HelpCircle',
          label: 'Status Unknown',
          description: 'Unable to determine system status'
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="bg-card rounded-lg p-8 neon-border glow-effect-strong">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-lg ${statusConfig?.bg} flex items-center justify-center pulse-animation`}>
            <Icon name={statusConfig?.icon} size={32} className={statusConfig?.color} />
          </div>
          <div>
            <h1 className={`text-3xl font-bold ${statusConfig?.color} font-headline mb-2`}>
              {statusConfig?.label}
            </h1>
            <p className="text-sm text-muted-foreground">{statusConfig?.description}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground mb-1">Last Updated</p>
          <p className="text-sm font-medium text-foreground flex items-center gap-1 justify-end">
            <Icon name="Clock" size={14} />
            {lastUpdated}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border/20">
        <div className="bg-muted/20 rounded-lg p-4 neon-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Icon name="AlertCircle" size={16} color="var(--color-destructive)" />
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">Active Incidents</h3>
          </div>
          <p className="text-3xl font-bold text-foreground font-headline">{activeIncidents}</p>
        </div>

        <div className="bg-muted/20 rounded-lg p-4 neon-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="CalendarClock" size={16} color="var(--color-primary)" />
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">Scheduled Maintenance</h3>
          </div>
          <p className="text-3xl font-bold text-foreground font-headline">{scheduledMaintenance}</p>
        </div>

        <div className="bg-muted/20 rounded-lg p-4 neon-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Icon name="Activity" size={16} color="var(--color-success)" />
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">System Uptime</h3>
          </div>
          <p className="text-3xl font-bold text-success font-headline">99.98%</p>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthOverview;