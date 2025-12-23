import React from 'react';
import Icon from '../../../components/AppIcon';

const RegionalLatencyMap = ({ regions }) => {
  const getLatencyColor = (latency) => {
    if (latency < 50) return 'text-success';
    if (latency < 100) return 'text-warning';
    return 'text-destructive';
  };

  const getLatencyStatus = (latency) => {
    if (latency < 50) return 'Excellent';
    if (latency < 100) return 'Good';
    return 'High';
  };

  return (
    <div className="bg-card rounded-lg p-6 neon-border glow-effect">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Globe" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-bold text-foreground font-headline">Regional Latency</h2>
      </div>
      <div className="mb-6">
        <iframe
          width="100%"
          height="300"
          loading="lazy"
          title="Global Server Network Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=40.7128,-74.0060&z=2&output=embed"
          className="rounded-lg border border-border/20"
        ></iframe>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {regions?.map((region) => (
          <div key={region?.id} className="bg-muted/20 rounded-lg p-4 neon-border hover:glow-effect-strong transition-all">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground">{region?.name}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <Icon name="MapPin" size={12} />
                  {region?.location}
                </p>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${getLatencyColor(region?.latency)} bg-current/10`}>
                {getLatencyStatus(region?.latency)}
              </div>
            </div>

            <div className="flex items-baseline gap-2 mb-3">
              <span className={`text-2xl font-bold ${getLatencyColor(region?.latency)} font-headline`}>
                {region?.latency}
              </span>
              <span className="text-xs text-muted-foreground">ms</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border/20">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Packet Loss</p>
                <p className="text-sm font-medium text-foreground">{region?.packetLoss}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Jitter</p>
                <p className="text-sm font-medium text-foreground">{region?.jitter}ms</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegionalLatencyMap;