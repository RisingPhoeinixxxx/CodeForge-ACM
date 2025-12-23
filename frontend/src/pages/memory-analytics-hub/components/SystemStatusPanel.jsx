import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatusPanel = ({ systems }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'text-success';
      case 'warning': return 'text-warning';
      case 'critical': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'optimal': return 'CheckCircle2';
      case 'warning': return 'AlertTriangle';
      case 'critical': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'optimal': return 'bg-success/10';
      case 'warning': return 'bg-warning/10';
      case 'critical': return 'bg-destructive/10';
      default: return 'bg-muted/10';
    }
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect">
      <h3 className="text-lg font-bold text-foreground mb-4 font-headline">System Status</h3>
      <div className="space-y-3">
        {systems?.map((system, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/5 hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${getStatusBg(system?.status)} flex items-center justify-center`}>
                <Icon name={system?.icon} size={16} color={`var(--color-${system?.status === 'optimal' ? 'success' : system?.status === 'warning' ? 'warning' : 'destructive'})`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{system?.name}</p>
                <p className="text-xs text-muted-foreground">{system?.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-foreground">{system?.value}</span>
              <Icon name={getStatusIcon(system?.status)} size={20} color={`var(--color-${system?.status === 'optimal' ? 'success' : system?.status === 'warning' ? 'warning' : 'destructive'})`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemStatusPanel;