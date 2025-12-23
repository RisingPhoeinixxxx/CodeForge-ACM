import React from 'react';
import Icon from '../../../components/AppIcon';

const MaintenanceSchedule = ({ schedules }) => {
  const getTypeConfig = (type) => {
    switch (type) {
      case 'planned':
        return {
          color: 'text-primary',
          bg: 'bg-primary/10',
          icon: 'Calendar'
        };
      case 'emergency':
        return {
          color: 'text-destructive',
          bg: 'bg-destructive/10',
          icon: 'AlertCircle'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/10',
          icon: 'Clock'
        };
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="CalendarClock" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-bold text-foreground font-headline">Maintenance Schedule</h2>
      </div>
      <div className="space-y-4">
        {schedules?.map((schedule) => {
          const typeConfig = getTypeConfig(schedule?.type);
          return (
            <div key={schedule?.id} className="bg-muted/20 rounded-lg p-4 hover:bg-muted/30 transition-colors neon-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${typeConfig?.bg} flex items-center justify-center`}>
                    <Icon name={typeConfig?.icon} size={20} className={typeConfig?.color} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{schedule?.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{schedule?.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${typeConfig?.color} ${typeConfig?.bg}`}>
                  {schedule?.type}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Start Time</p>
                  <p className="text-sm font-medium text-foreground flex items-center gap-1">
                    <Icon name="Clock" size={14} />
                    {schedule?.startTime}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="text-sm font-medium text-foreground flex items-center gap-1">
                    <Icon name="Timer" size={14} />
                    {schedule?.duration}
                  </p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border/20">
                <p className="text-xs text-muted-foreground mb-2">Affected Services:</p>
                <div className="flex flex-wrap gap-2">
                  {schedule?.affectedServices?.map((service, idx) => (
                    <span key={idx} className="px-2 py-1 rounded bg-primary/10 text-xs text-primary">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MaintenanceSchedule;