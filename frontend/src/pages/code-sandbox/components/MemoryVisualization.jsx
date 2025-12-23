import React from 'react';
import Icon from '../../../components/AppIcon';

const MemoryVisualization = ({ memoryData }) => {
  const calculatePercentage = (used, total) => {
    return ((used / total) * 100)?.toFixed(1);
  };

  return (
    <div className="bg-card border border-border/20 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="HardDrive" size={18} color="var(--color-accent)" />
        <span className="text-sm font-medium text-foreground font-headline">
          Memory Analytics
        </span>
      </div>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Heap Memory</span>
            <span className="text-xs text-foreground font-medium">
              {memoryData?.heap?.used}MB / {memoryData?.heap?.total}MB
            </span>
          </div>
          <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
              style={{ width: `${calculatePercentage(memoryData?.heap?.used, memoryData?.heap?.total)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Stack Memory</span>
            <span className="text-xs text-foreground font-medium">
              {memoryData?.stack?.used}MB / {memoryData?.stack?.total}MB
            </span>
          </div>
          <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-success to-warning transition-all duration-500"
              style={{ width: `${calculatePercentage(memoryData?.stack?.used, memoryData?.stack?.total)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Cache Memory</span>
            <span className="text-xs text-foreground font-medium">
              {memoryData?.cache?.used}MB / {memoryData?.cache?.total}MB
            </span>
          </div>
          <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-destructive transition-all duration-500"
              style={{ width: `${calculatePercentage(memoryData?.cache?.used, memoryData?.cache?.total)}%` }}
            />
          </div>
        </div>

        <div className="pt-3 border-t border-border/20">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-2 rounded bg-muted/20">
              <div className="text-xs text-muted-foreground mb-1">Page Faults</div>
              <div className="text-lg font-bold text-foreground font-headline">
                {memoryData?.pageFaults}
              </div>
            </div>
            <div className="p-2 rounded bg-muted/20">
              <div className="text-xs text-muted-foreground mb-1">Cache Hits</div>
              <div className="text-lg font-bold text-foreground font-headline">
                {memoryData?.cacheHits}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryVisualization;