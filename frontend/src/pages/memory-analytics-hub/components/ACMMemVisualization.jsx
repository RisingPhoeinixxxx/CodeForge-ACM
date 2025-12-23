import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const ACMMemVisualization = ({ layers, activeLayer, onLayerChange }) => {
  const [hoveredLayer, setHoveredLayer] = useState(null);

  const getLayerColor = (index) => {
    const colors = ['primary', 'accent', 'success', 'warning'];
    return colors?.[index % colors?.length];
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-foreground font-headline">ACM-Mem Architecture</h3>
          <p className="text-xs text-muted-foreground mt-1">Adoptive Co-Managed Memory Layers</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/10">
          <Icon name="Layers" size={16} color="var(--color-primary)" />
          <span className="text-xs font-semibold text-primary">Real-time Visualization</span>
        </div>
      </div>
      <div className="relative h-80 mb-6">
        <div className="absolute inset-0 flex flex-col justify-center gap-4">
          {layers?.map((layer, index) => (
            <div
              key={index}
              className={`relative transition-all duration-300 cursor-pointer ${
                activeLayer === index ? 'scale-105' : hoveredLayer === index ? 'scale-102' : ''
              }`}
              onMouseEnter={() => setHoveredLayer(index)}
              onMouseLeave={() => setHoveredLayer(null)}
              onClick={() => onLayerChange(index)}
            >
              <div
                className={`h-16 rounded-lg border-2 transition-all duration-300 ${
                  activeLayer === index
                    ? `border-${getLayerColor(index)} bg-${getLayerColor(index)}/20 glow-effect-strong`
                    : `border-${getLayerColor(index)}/30 bg-${getLayerColor(index)}/5`
                }`}
                style={{
                  width: `${100 - index * 10}%`,
                  marginLeft: `${index * 5}%`
                }}
              >
                <div className="h-full flex items-center justify-between px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-${getLayerColor(index)}/20 flex items-center justify-center`}>
                      <Icon name={layer?.icon} size={16} color={`var(--color-${getLayerColor(index)})`} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{layer?.name}</p>
                      <p className="text-xs text-muted-foreground">{layer?.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="text-sm font-bold text-foreground">{layer?.capacity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Speed</p>
                      <p className="text-sm font-bold text-foreground">{layer?.speed}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Usage</p>
                      <p className={`text-sm font-bold text-${getLayerColor(index)}`}>{layer?.usage}%</p>
                    </div>
                  </div>
                </div>
              </div>
              {(activeLayer === index || hoveredLayer === index) && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-card border border-primary/20 text-xs text-primary whitespace-nowrap">
                  {layer?.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-3 rounded-lg bg-muted/5 border border-border/20">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Zap" size={16} color="var(--color-primary)" />
            <span className="text-xs text-muted-foreground">Hit Rate</span>
          </div>
          <p className="text-xl font-bold text-foreground">94.7%</p>
        </div>
        <div className="p-3 rounded-lg bg-muted/5 border border-border/20">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Clock" size={16} color="var(--color-success)" />
            <span className="text-xs text-muted-foreground">Avg Latency</span>
          </div>
          <p className="text-xl font-bold text-foreground">2.3ms</p>
        </div>
        <div className="p-3 rounded-lg bg-muted/5 border border-border/20">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Activity" size={16} color="var(--color-warning)" />
            <span className="text-xs text-muted-foreground">Throughput</span>
          </div>
          <p className="text-xl font-bold text-foreground">1.2M/s</p>
        </div>
      </div>
    </div>
  );
};

export default ACMMemVisualization;