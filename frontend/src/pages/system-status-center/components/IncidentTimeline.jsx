import React from 'react';
import Icon from '../../../components/AppIcon';

const IncidentTimeline = ({ incidents }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          color: 'text-destructive',
          bg: 'bg-destructive/10',
          icon: 'AlertOctagon'
        };
      case 'major':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          icon: 'AlertTriangle'
        };
      case 'minor':
        return {
          color: 'text-primary',
          bg: 'bg-primary/10',
          icon: 'Info'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/10',
          icon: 'Circle'
        };
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="History" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-bold text-foreground font-headline">Incident History</h2>
      </div>
      <div className="space-y-4">
        {incidents?.map((incident, index) => {
          const severityConfig = getSeverityConfig(incident?.severity);
          return (
            <div key={incident?.id} className="relative pl-8">
              {index !== incidents?.length - 1 && (
                <div className="absolute left-2 top-8 bottom-0 w-px bg-border/20"></div>
              )}
              <div className={`absolute left-0 top-1 w-4 h-4 rounded-full ${severityConfig?.bg} flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-full ${severityConfig?.color?.replace('text-', 'bg-')}`}></div>
              </div>
              <div className="bg-muted/20 rounded-lg p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon name={severityConfig?.icon} size={16} className={severityConfig?.color} />
                    <h3 className="text-sm font-bold text-foreground">{incident?.title}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${severityConfig?.color} ${severityConfig?.bg}`}>
                    {incident?.severity}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{incident?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Icon name="Calendar" size={12} />
                      {incident?.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Clock" size={12} />
                      {incident?.duration}
                    </span>
                  </div>
                  <span className={`text-xs font-medium ${incident?.status === 'resolved' ? 'text-success' : 'text-warning'}`}>
                    {incident?.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IncidentTimeline;