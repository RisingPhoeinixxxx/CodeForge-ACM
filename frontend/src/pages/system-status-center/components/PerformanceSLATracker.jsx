import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceSLATracker = ({ slaMetrics }) => {
  const getComplianceColor = (percentage) => {
    if (percentage >= 99.9) return 'text-success';
    if (percentage >= 99.0) return 'text-warning';
    return 'text-destructive';
  };

  const getComplianceStatus = (percentage) => {
    if (percentage >= 99.9) return 'Excellent';
    if (percentage >= 99.0) return 'Good';
    return 'Below Target';
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Target" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-bold text-foreground font-headline">SLA Performance</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slaMetrics?.map((metric) => (
          <div key={metric?.id} className="bg-muted/20 rounded-lg p-4 neon-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-foreground">{metric?.name}</h3>
              <span className={`text-xs font-medium ${getComplianceColor(metric?.current)}`}>
                {getComplianceStatus(metric?.current)}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline gap-2 mb-2">
                <span className={`text-3xl font-bold ${getComplianceColor(metric?.current)} font-headline`}>
                  {metric?.current}%
                </span>
                <span className="text-xs text-muted-foreground">/ {metric?.target}% target</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full ${getComplianceColor(metric?.current)?.replace('text-', 'bg-')} transition-all duration-500`}
                  style={{ width: `${metric?.current}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/20">
              <div>
                <p className="text-xs text-muted-foreground mb-1">This Month</p>
                <p className="text-sm font-medium text-foreground">{metric?.thisMonth}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Last Month</p>
                <p className="text-sm font-medium text-foreground">{metric?.lastMonth}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceSLATracker;