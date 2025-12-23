import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OptimizationSuggestion = ({ suggestion }) => {
  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getImpactBg = (impact) => {
    switch (impact) {
      case 'high':
        return 'bg-error/10';
      case 'medium':
        return 'bg-warning/10';
      case 'low':
        return 'bg-success/10';
      default:
        return 'bg-muted/10';
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border/20 neon-border transition-all duration-300 hover:border-primary/40">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getImpactBg(suggestion?.impact)}`}>
            <Icon name={suggestion?.icon} size={20} color={`var(--color-${suggestion?.impact === 'high' ? 'error' : suggestion?.impact === 'medium' ? 'warning' : 'success'})`} />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-semibold text-foreground mb-1 font-headline">{suggestion?.title}</h4>
            <p className="text-sm text-muted-foreground font-body">{suggestion?.description}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getImpactColor(suggestion?.impact)} ${getImpactBg(suggestion?.impact)}`}>
          {suggestion?.impact?.toUpperCase()}
        </div>
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Estimated Improvement:</span>
          <span className="text-success font-semibold">+{suggestion?.improvement}%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Implementation Time:</span>
          <span className="text-foreground font-semibold">{suggestion?.timeEstimate}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="default" size="sm" className="cta-button-primary" iconName="Zap" iconPosition="left">
          Apply Fix
        </Button>
        <Button variant="outline" size="sm" iconName="FileText" iconPosition="left">
          View Details
        </Button>
      </div>
    </div>
  );
};

export default OptimizationSuggestion;