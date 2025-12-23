import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PerformanceLeaderboard = ({ entries }) => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return 'Trophy';
      case 2:
        return 'Award';
      case 3:
        return 'Medal';
      default:
        return 'User';
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'text-warning';
      case 2:
        return 'text-muted-foreground';
      case 3:
        return 'text-warning/70';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border overflow-hidden">
      <div className="p-6 border-b border-border/20">
        <h3 className="text-lg font-bold text-foreground font-headline">Performance Leaderboard</h3>
        <p className="text-sm text-muted-foreground mt-1">Top optimizers this week</p>
      </div>
      <div className="divide-y divide-border/10">
        {entries?.map((entry, index) => (
          <div key={entry?.id} className="p-4 hover:bg-muted/20 transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8">
                <Icon name={getRankIcon(entry?.rank)} size={20} className={getRankColor(entry?.rank)} />
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
                <Image src={entry?.avatar} alt={entry?.avatarAlt} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-foreground truncate">{entry?.name}</h4>
                <p className="text-xs text-muted-foreground">{entry?.optimizations} optimizations</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-success">+{entry?.improvement}%</p>
                <p className="text-xs text-muted-foreground">{entry?.score} pts</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceLeaderboard;