import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceShowcase = () => {
  const [activeMetric, setActiveMetric] = useState('throughput');

  const metrics = {
    throughput: {
      title: "Throughput Optimization",
      value: "15.2K",
      unit: "ops/sec",
      improvement: "+247%",
      description: "ACM-Mem technology delivers unprecedented throughput by intelligently managing memory allocation and cache utilization.",
      chart: [65, 72, 68, 85, 92, 88, 95, 98],
      color: "var(--color-primary)"
    },
    latency: {
      title: "Response Latency",
      value: "23",
      unit: "ms",
      improvement: "-68%",
      description: "Global CDN infrastructure and edge computing ensure minimal latency for code execution across all regions.",
      chart: [95, 88, 82, 75, 68, 52, 38, 23],
      color: "var(--color-success)"
    },
    cache: {
      title: "Cache Hit Ratio",
      value: "98.7",
      unit: "%",
      improvement: "+12%",
      description: "Advanced memory management algorithms maximize cache efficiency, reducing page faults and improving overall performance.",
      chart: [78, 82, 85, 88, 91, 94, 96, 98.7],
      color: "var(--color-accent)"
    },
    efficiency: {
      title: "CPU Efficiency",
      value: "94.3",
      unit: "%",
      improvement: "+31%",
      description: "Optimized scheduling algorithms and resource allocation ensure maximum CPU utilization without bottlenecks.",
      chart: [68, 72, 76, 82, 85, 89, 92, 94.3],
      color: "var(--color-warning)"
    }
  };

  const currentMetric = metrics?.[activeMetric];

  return (
    <section className="relative py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 glow-effect mb-6">
            <Icon name="Gauge" size={16} color="var(--color-accent)" />
            <span className="text-sm font-cta text-accent">Performance Metrics</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-4">
            ACM-Mem Performance Showcase
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Real-world performance improvements powered by Adoptive Co-Managed Memory technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Metric Selector */}
          <div className="space-y-4">
            {Object.entries(metrics)?.map(([key, metric]) => (
              <button
                key={key}
                onClick={() => setActiveMetric(key)}
                className={`w-full p-6 rounded-xl text-left transition-all duration-300 ${
                  activeMetric === key
                    ? 'bg-card border-2 border-primary glow-effect-strong' :'bg-card/50 border border-border/20 neon-border hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-headline font-bold text-foreground">
                    {metric?.title}
                  </h3>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-headline ${
                    activeMetric === key
                      ? 'bg-success/20 text-success border border-success/30' :'bg-muted/50 text-muted-foreground'
                  }`}>
                    <Icon name="TrendingUp" size={12} />
                    {metric?.improvement}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-headline font-bold" style={{ color: metric?.color }}>
                    {metric?.value}
                  </span>
                  <span className="text-lg text-muted-foreground font-body">{metric?.unit}</span>
                </div>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {metric?.description}
                </p>
              </button>
            ))}
          </div>

          {/* Visualization Panel */}
          <div className="p-8 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border">
            {/* Chart Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-headline font-bold text-foreground mb-1">
                  {currentMetric?.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body">Last 8 measurements</p>
              </div>
              <div className="text-right">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-headline font-bold" style={{ color: currentMetric?.color }}>
                    {currentMetric?.value}
                  </span>
                  <span className="text-lg text-muted-foreground font-body">{currentMetric?.unit}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-success text-sm font-headline">
                  <Icon name="TrendingUp" size={14} />
                  {currentMetric?.improvement}
                </span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="relative h-64 mb-6">
              <div className="absolute inset-0 flex items-end justify-between gap-2">
                {currentMetric?.chart?.map((value, index) => {
                  const maxValue = Math.max(...currentMetric?.chart);
                  const height = (value / maxValue) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-lg transition-all duration-500 glow-effect relative group"
                        style={{
                          height: `${height}%`,
                          backgroundColor: currentMetric?.color,
                          opacity: index === currentMetric?.chart?.length - 1 ? 1 : 0.6
                        }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-card px-2 py-1 rounded text-xs font-headline text-foreground whitespace-nowrap">
                          {value}{currentMetric?.unit}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground font-body">T{index + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2 mb-1">
                  <Icon name="TrendingUp" size={14} color="var(--color-primary)" />
                  <span className="text-xs text-muted-foreground font-body">Peak</span>
                </div>
                <p className="text-lg font-headline font-bold text-primary">
                  {Math.max(...currentMetric?.chart)}{currentMetric?.unit}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-2 mb-1">
                  <Icon name="Activity" size={14} color="var(--color-success)" />
                  <span className="text-xs text-muted-foreground font-body">Average</span>
                </div>
                <p className="text-lg font-headline font-bold text-success">
                  {(currentMetric?.chart?.reduce((a, b) => a + b, 0) / currentMetric?.chart?.length)?.toFixed(1)}{currentMetric?.unit}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <div className="flex items-center gap-2 mb-1">
                  <Icon name="Zap" size={14} color="var(--color-accent)" />
                  <span className="text-xs text-muted-foreground font-body">Stability</span>
                </div>
                <p className="text-lg font-headline font-bold text-accent">99.8%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 glow-effect text-center">
          <h3 className="text-2xl font-headline font-bold text-foreground mb-3">
            Experience the Performance Difference
          </h3>
          <p className="text-muted-foreground font-body mb-6 max-w-2xl mx-auto">
            Join thousands of developers leveraging ACM-Mem technology for superior code execution and optimization.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-cta font-bold text-lg cta-button-primary">
            <Icon name="Rocket" size={24} />
            Start Optimizing Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default PerformanceShowcase;