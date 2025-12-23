import React from 'react';
import Icon from '../../../components/AppIcon';

const CommunityStats = () => {
  const stats = [
    {
      id: 1,
      label: "Active Developers",
      value: "47,892",
      change: "+12.5%",
      trend: "up",
      icon: "Users",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      label: "Code Snippets",
      value: "128,456",
      change: "+8.3%",
      trend: "up",
      icon: "Code2",
      color: "var(--color-success)"
    },
    {
      id: 3,
      label: "Active Sessions",
      value: "3,247",
      change: "+23.1%",
      trend: "up",
      icon: "Activity",
      color: "var(--color-accent)"
    },
    {
      id: 4,
      label: "Optimizations Shared",
      value: "89,234",
      change: "+15.7%",
      trend: "up",
      icon: "Zap",
      color: "var(--color-warning)"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card rounded-lg p-6 border border-border/20 neon-border glow-effect transition-all duration-300 hover:glow-effect-strong"
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${stat?.color}20` }}
            >
              <Icon name={stat?.icon} size={24} color={stat?.color} />
            </div>
            <div className="flex items-center gap-1 text-success text-sm font-medium">
              <Icon name="TrendingUp" size={16} />
              <span>{stat?.change}</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold text-foreground font-headline">
              {stat?.value}
            </p>
            <p className="text-sm text-muted-foreground font-body">
              {stat?.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommunityStats;