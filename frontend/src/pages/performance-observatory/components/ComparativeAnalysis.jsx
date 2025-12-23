import React from 'react';
import Icon from '../../../components/AppIcon';

const ComparativeAnalysis = ({ comparison }) => {
  const getComparisonColor = (value) => {
    if (value > 0) return 'text-success';
    if (value < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getComparisonIcon = (value) => {
    if (value > 0) return 'ArrowUp';
    if (value < 0) return 'ArrowDown';
    return 'Minus';
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border/20 neon-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground font-headline">{comparison?.title}</h3>
        <span className="text-xs text-muted-foreground">{comparison?.period}</span>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-xs text-muted-foreground mb-2">Before Optimization</p>
            <p className="text-2xl font-bold text-foreground font-headline">{comparison?.before?.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{comparison?.before?.label}</p>
          </div>
          <div className="space-y-2">
            {comparison?.before?.metrics?.map((metric, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{metric?.label}:</span>
                <span className="text-foreground font-semibold">{metric?.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="text-center p-4 bg-success/5 rounded-lg border border-success/20">
            <p className="text-xs text-muted-foreground mb-2">After Optimization</p>
            <p className="text-2xl font-bold text-success font-headline">{comparison?.after?.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{comparison?.after?.label}</p>
          </div>
          <div className="space-y-2">
            {comparison?.after?.metrics?.map((metric, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{metric?.label}:</span>
                <div className="flex items-center gap-1">
                  <span className="text-foreground font-semibold">{metric?.value}</span>
                  <Icon
                    name={getComparisonIcon(metric?.change)}
                    size={14}
                    className={getComparisonColor(metric?.change)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-border/10">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Overall Improvement:</span>
          <div className="flex items-center gap-2">
            <Icon name="TrendingUp" size={18} className="text-success" />
            <span className="text-lg font-bold text-success">+{comparison?.improvement}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparativeAnalysis;