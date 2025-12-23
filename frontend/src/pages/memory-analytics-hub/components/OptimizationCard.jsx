import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OptimizationCard = ({ title, description, impact, difficulty, category, recommendations }) => {
  const getImpactColor = () => {
    if (impact === 'high') return 'text-success';
    if (impact === 'medium') return 'text-warning';
    return 'text-muted-foreground';
  };

  const getDifficultyColor = () => {
    if (difficulty === 'easy') return 'text-success';
    if (difficulty === 'medium') return 'text-warning';
    return 'text-destructive';
  };

  const getCategoryIcon = () => {
    switch (category) {
      case 'memory': return 'Database';
      case 'cpu': return 'Cpu';
      case 'cache': return 'HardDrive';
      case 'algorithm': return 'GitBranch';
      default: return 'Zap';
    }
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect hover:glow-effect-strong transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name={getCategoryIcon()} size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground font-headline">{title}</h3>
            <p className="text-xs text-muted-foreground capitalize">{category} optimization</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className={`px-2 py-1 rounded text-xs font-semibold ${getImpactColor()} bg-current/10`}>
            {impact?.toUpperCase()}
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4 font-body">{description}</p>
      <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border/20">
        <div className="flex items-center gap-2">
          <Icon name="TrendingUp" size={16} color="var(--color-success)" />
          <span className="text-xs text-muted-foreground">Impact: <span className={getImpactColor()}>{impact}</span></span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Target" size={16} color="var(--color-warning)" />
          <span className="text-xs text-muted-foreground">Difficulty: <span className={getDifficultyColor()}>{difficulty}</span></span>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <p className="text-xs font-semibold text-foreground">Recommendations:</p>
        <ul className="space-y-1">
          {recommendations?.map((rec, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Icon name="ChevronRight" size={14} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
      <Button variant="outline" size="sm" fullWidth iconName="ArrowRight" iconPosition="right">
        Apply Optimization
      </Button>
    </div>
  );
};

export default OptimizationCard;