import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricCard from './components/MetricCard';
import PerformanceChart from './components/PerformanceChart';
import MemoryHeatmap from './components/MemoryHeatmap';
import OptimizationCard from './components/OptimizationCard';
import SystemStatusPanel from './components/SystemStatusPanel';
import PerformanceComparison from './components/PerformanceComparison';
import ACMMemVisualization from './components/ACMMemVisualization';
import HistoricalTrends from './components/HistoricalTrends';

const MemoryAnalyticsHub = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeLayer, setActiveLayer] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const currentYear = new Date()?.getFullYear();

  const metrics = [
    {
      title: "CPU Usage",
      value: "67.3",
      unit: "%",
      trend: "up",
      trendValue: "+5.2%",
      icon: "Cpu",
      color: "primary",
      description: "Average across all cores"
    },
    {
      title: "Memory Allocated",
      value: "8.4",
      unit: "GB",
      trend: "down",
      trendValue: "-2.1%",
      icon: "Database",
      color: "accent",
      description: "Total system memory usage"
    },
    {
      title: "Cache Hit Rate",
      value: "94.7",
      unit: "%",
      trend: "up",
      trendValue: "+3.8%",
      icon: "Zap",
      color: "success",
      description: "L1/L2/L3 combined efficiency"
    },
    {
      title: "Page Faults",
      value: "142",
      unit: "/sec",
      trend: "down",
      trendValue: "-12.5%",
      icon: "AlertTriangle",
      color: "warning",
      description: "Minor and major faults"
    },
    {
      title: "Throughput",
      value: "1.2M",
      unit: "ops/s",
      trend: "up",
      trendValue: "+8.4%",
      icon: "Activity",
      color: "primary",
      description: "Operations per second"
    },
    {
      title: "Latency",
      value: "2.3",
      unit: "ms",
      trend: "down",
      trendValue: "-0.8ms",
      icon: "Clock",
      color: "success",
      description: "Average response time"
    }
  ];

  const cpuData = [
    { time: "00:00", usage: 45, cores: 8, threads: 16 },
    { time: "04:00", usage: 52, cores: 8, threads: 16 },
    { time: "08:00", usage: 68, cores: 8, threads: 16 },
    { time: "12:00", usage: 75, cores: 8, threads: 16 },
    { time: "16:00", usage: 82, cores: 8, threads: 16 },
    { time: "20:00", usage: 67, cores: 8, threads: 16 }
  ];

  const memoryData = [
    { time: "00:00", allocated: 6.2, cached: 2.1, free: 7.7 },
    { time: "04:00", allocated: 6.8, cached: 2.3, free: 6.9 },
    { time: "08:00", allocated: 7.5, cached: 2.8, free: 5.7 },
    { time: "12:00", allocated: 8.2, cached: 3.1, free: 4.7 },
    { time: "16:00", allocated: 8.9, cached: 3.4, free: 3.7 },
    { time: "20:00", allocated: 8.4, cached: 3.2, free: 4.4 }
  ];

  const cacheData = [
    { time: "00:00", l1: 98, l2: 95, l3: 92 },
    { time: "04:00", l1: 97, l2: 94, l3: 91 },
    { time: "08:00", l1: 96, l2: 93, l3: 89 },
    { time: "12:00", l1: 95, l2: 92, l3: 88 },
    { time: "16:00", l1: 97, l2: 94, l3: 90 },
    { time: "20:00", l1: 98, l2: 95, l3: 92 }
  ];

  const heatmapData = Array.from({ length: 96 }, (_, i) => ({
    id: i + 1,
    usage: Math.floor(Math.random() * 100)
  }));

  const optimizations = [
    {
      title: "Implement Memory Pooling",
      description: "Reduce allocation overhead by implementing a memory pool for frequently allocated objects. This can significantly decrease garbage collection pressure and improve overall performance.",
      impact: "high",
      difficulty: "medium",
      category: "memory",
      recommendations: [
        "Create object pools for frequently used data structures",
        "Implement custom allocators for hot paths",
        "Monitor pool utilization and adjust sizes dynamically"
      ]
    },
    {
      title: "Optimize Cache Line Alignment",
      description: "Align data structures to cache line boundaries to reduce false sharing and improve cache utilization. This is particularly effective for multi-threaded applications.",
      impact: "medium",
      difficulty: "hard",
      category: "cache",
      recommendations: [
        "Use compiler directives for alignment",
        "Pad structures to avoid false sharing",
        "Profile cache miss rates before and after"
      ]
    },
    {
      title: "Reduce Page Fault Frequency",
      description: "Optimize memory access patterns to minimize page faults. Consider using memory-mapped files and prefetching strategies for predictable access patterns.",
      impact: "high",
      difficulty: "easy",
      category: "memory",
      recommendations: [
        "Implement sequential access patterns where possible",
        "Use madvise() for memory access hints",
        "Consider huge pages for large allocations"
      ]
    },
    {
      title: "Improve Algorithm Efficiency",
      description: "Replace O(n²) algorithms with more efficient alternatives. Profile hot paths and consider using specialized data structures for better time complexity.",
      impact: "high",
      difficulty: "medium",
      category: "algorithm",
      recommendations: [
        "Use hash tables instead of linear searches",
        "Implement binary search for sorted data",
        "Consider bloom filters for membership tests"
      ]
    }
  ];

  const systemStatus = [
    {
      name: "Memory Controller",
      description: "ACM-Mem coordination layer",
      value: "Optimal",
      status: "optimal",
      icon: "Cpu"
    },
    {
      name: "Cache Hierarchy",
      description: "L1/L2/L3 performance",
      value: "94.7%",
      status: "optimal",
      icon: "Layers"
    },
    {
      name: "Page Table",
      description: "Virtual memory mapping",
      value: "Warning",
      status: "warning",
      icon: "FileText"
    },
    {
      name: "Scheduler",
      description: "Process scheduling efficiency",
      value: "Optimal",
      status: "optimal",
      icon: "Clock"
    }
  ];

  const comparisonData = [
    { name: "Before ACM-Mem", value: 245, improvement: "+0%" },
    { name: "With ACM-Mem", value: 189, improvement: "+29.8%" },
    { name: "Optimized", value: 156, improvement: "+57.1%" },
    { name: "Peak Performance", value: 134, improvement: "+82.8%" }
  ];

  const acmMemLayers = [
    {
      name: "L1 Cache",
      type: "Hardware Cache",
      capacity: "256 KB",
      speed: "0.5 ns",
      usage: 87,
      icon: "Zap",
      description: "Fastest access, closest to CPU cores"
    },
    {
      name: "L2 Cache",
      type: "Hardware Cache",
      capacity: "2 MB",
      speed: "3 ns",
      usage: 72,
      icon: "Layers",
      description: "Shared between cores, moderate speed"
    },
    {
      name: "L3 Cache",
      type: "Hardware Cache",
      capacity: "16 MB",
      speed: "12 ns",
      usage: 65,
      icon: "Database",
      description: "Shared across all cores"
    },
    {
      name: "Main Memory",
      type: "System RAM",
      capacity: "16 GB",
      speed: "100 ns",
      usage: 54,
      icon: "HardDrive",
      description: "Primary system memory"
    }
  ];

  const historicalData = [
    { time: "00:00", cpu: 45, memory: 52, cache: 94 },
    { time: "02:00", cpu: 48, memory: 54, cache: 93 },
    { time: "04:00", cpu: 52, memory: 56, cache: 92 },
    { time: "06:00", cpu: 58, memory: 59, cache: 91 },
    { time: "08:00", cpu: 68, memory: 64, cache: 89 },
    { time: "10:00", cpu: 72, memory: 68, cache: 88 },
    { time: "12:00", cpu: 75, memory: 71, cache: 87 },
    { time: "14:00", cpu: 78, memory: 74, cache: 86 },
    { time: "16:00", cpu: 82, memory: 78, cache: 85 },
    { time: "18:00", cpu: 76, memory: 72, cache: 88 },
    { time: "20:00", cpu: 67, memory: 65, cache: 91 },
    { time: "22:00", cpu: 58, memory: 59, cache: 93 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'performance', label: 'Performance', icon: 'Activity' },
    { id: 'optimization', label: 'Optimization', icon: 'Zap' },
    { id: 'acm-mem', label: 'ACM-Mem', icon: 'Layers' }
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Performance report exported successfully!');
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Memory Analytics Hub - CodeForge ACM</title>
        <meta name="description" content="Comprehensive system resource visualization and optimization recommendations with ACM-Mem technology" />
      </Helmet>
      <Header />
      <main className="main-content bg-background">
        <div className="min-h-screen">
          {/* Hero Section */}
          <section className="relative py-16 px-6 border-b border-border/20">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
            <div className="max-w-7xl mx-auto relative">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center glow-effect">
                      <Icon name="Activity" size={24} color="var(--color-primary)" />
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold text-foreground font-headline">Memory Analytics Hub</h1>
                      <p className="text-muted-foreground font-body">Real-time system resource monitoring & optimization</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/20">
                      <div className="w-2 h-2 rounded-full bg-success pulse-animation" />
                      <span className="text-xs text-success font-semibold">Live Monitoring</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                      <Icon name="Zap" size={14} color="var(--color-primary)" />
                      <span className="text-xs text-primary font-semibold">ACM-Mem Enabled</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" iconName="Download" iconPosition="left" onClick={handleExport} loading={isExporting}>
                    Export Report
                  </Button>
                  <Button variant="default" className="cta-button-primary" iconName="Settings" iconPosition="left">
                    Configure
                  </Button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab?.id
                        ? 'bg-primary/20 text-primary border border-primary/40 glow-effect' :'bg-muted/5 text-muted-foreground hover:bg-muted/10 border border-transparent'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    {tab?.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <section className="py-12 px-6">
              <div className="max-w-7xl mx-auto space-y-8">
                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {metrics?.map((metric, index) => (
                    <MetricCard key={index} {...metric} />
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PerformanceChart
                    title="CPU Usage Over Time"
                    data={cpuData}
                    type="area"
                    dataKeys={['usage']}
                    colors={['var(--color-primary)']}
                  />
                  <PerformanceChart
                    title="Memory Allocation"
                    data={memoryData}
                    type="area"
                    dataKeys={['allocated', 'cached', 'free']}
                    colors={['var(--color-accent)', 'var(--color-primary)', 'var(--color-success)']}
                  />
                </div>

                {/* Heatmap and Status */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <MemoryHeatmap data={heatmapData} title="Memory Block Usage Heatmap" />
                  </div>
                  <SystemStatusPanel systems={systemStatus} />
                </div>
              </div>
            </section>
          )}

          {/* Performance Tab */}
          {activeTab === 'performance' && (
            <section className="py-12 px-6">
              <div className="max-w-7xl mx-auto space-y-8">
                <HistoricalTrends data={historicalData} title="Historical Performance Trends" />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PerformanceChart
                    title="Cache Hit Rates"
                    data={cacheData}
                    type="line"
                    dataKeys={['l1', 'l2', 'l3']}
                    colors={['var(--color-success)', 'var(--color-primary)', 'var(--color-warning)']}
                  />
                  <PerformanceComparison
                    data={comparisonData}
                    title="Execution Time Comparison"
                    metric="Time (ms)"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon name="TrendingUp" size={24} color="var(--color-success)" />
                      <h3 className="text-lg font-bold text-foreground font-headline">Performance Score</h3>
                    </div>
                    <p className="text-4xl font-bold text-success mb-2">92.4</p>
                    <p className="text-sm text-muted-foreground">Excellent performance rating</p>
                  </div>
                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon name="Zap" size={24} color="var(--color-primary)" />
                      <h3 className="text-lg font-bold text-foreground font-headline">Efficiency</h3>
                    </div>
                    <p className="text-4xl font-bold text-primary mb-2">87.6%</p>
                    <p className="text-sm text-muted-foreground">Resource utilization rate</p>
                  </div>
                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon name="Target" size={24} color="var(--color-warning)" />
                      <h3 className="text-lg font-bold text-foreground font-headline">Optimization</h3>
                    </div>
                    <p className="text-4xl font-bold text-warning mb-2">+57%</p>
                    <p className="text-sm text-muted-foreground">Improvement potential</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Optimization Tab */}
          {activeTab === 'optimization' && (
            <section className="py-12 px-6">
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground font-headline mb-2">Optimization Recommendations</h2>
                      <p className="text-muted-foreground font-body">AI-powered suggestions to improve system performance</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10">
                      <Icon name="Sparkles" size={20} color="var(--color-primary)" />
                      <span className="text-sm font-semibold text-primary">ML-Powered</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {optimizations?.map((opt, index) => (
                      <OptimizationCard key={index} {...opt} />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <h3 className="text-lg font-bold text-foreground mb-4 font-headline">Quick Wins</h3>
                    <div className="space-y-3">
                      {[
                        { title: "Enable compiler optimizations", impact: "Medium", time: "5 min" },
                        { title: "Adjust memory pool sizes", impact: "High", time: "10 min" },
                        { title: "Update cache policies", impact: "Medium", time: "15 min" },
                        { title: "Optimize hot paths", impact: "High", time: "30 min" }
                      ]?.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/5 hover:bg-muted/10 transition-colors">
                          <div className="flex items-center gap-3">
                            <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
                            <span className="text-sm text-foreground">{item?.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-primary font-semibold">{item?.impact}</span>
                            <span className="text-xs text-muted-foreground">• {item?.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <h3 className="text-lg font-bold text-foreground mb-4 font-headline">Performance Insights</h3>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                          <span className="text-sm font-semibold text-success">Positive Trend</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Cache hit rate improved by 12% over the last 24 hours</p>
                      </div>
                      <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
                          <span className="text-sm font-semibold text-warning">Attention Required</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Page fault rate increased during peak hours</p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon name="Info" size={16} color="var(--color-primary)" />
                          <span className="text-sm font-semibold text-primary">Recommendation</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Consider implementing memory pooling for 23% performance gain</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ACM-Mem Tab */}
          {activeTab === 'acm-mem' && (
            <section className="py-12 px-6">
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center glow-effect">
                      <Icon name="Layers" size={24} color="var(--color-primary)" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground font-headline">ACM-Mem Technology</h2>
                      <p className="text-muted-foreground font-body">Adoptive Co-Managed Memory Architecture</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 font-body">
                    ACM-Mem is a revolutionary memory management system that intelligently coordinates between hardware caches and system memory to optimize data access patterns. By analyzing real-time usage patterns and predicting future access needs, ACM-Mem achieves up to 57% performance improvement over traditional memory management approaches.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <Icon name="Zap" size={24} color="var(--color-primary)" className="mb-2" />
                      <h4 className="text-sm font-bold text-foreground mb-1">Adaptive Allocation</h4>
                      <p className="text-xs text-muted-foreground">Dynamic memory allocation based on workload patterns</p>
                    </div>
                    <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                      <Icon name="Target" size={24} color="var(--color-success)" className="mb-2" />
                      <h4 className="text-sm font-bold text-foreground mb-1">Predictive Caching</h4>
                      <p className="text-xs text-muted-foreground">ML-powered cache prefetching for optimal hit rates</p>
                    </div>
                    <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                      <Icon name="Activity" size={24} color="var(--color-warning)" className="mb-2" />
                      <h4 className="text-sm font-bold text-foreground mb-1">Real-time Optimization</h4>
                      <p className="text-xs text-muted-foreground">Continuous performance tuning and adjustment</p>
                    </div>
                  </div>
                </div>

                <ACMMemVisualization
                  layers={acmMemLayers}
                  activeLayer={activeLayer}
                  onLayerChange={setActiveLayer}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <h3 className="text-lg font-bold text-foreground mb-4 font-headline">Performance Metrics</h3>
                    <div className="space-y-4">
                      {[
                        { label: "Memory Bandwidth", value: "42.3 GB/s", icon: "Gauge", color: "primary" },
                        { label: "Access Latency", value: "2.3 ms", icon: "Clock", color: "success" },
                        { label: "Cache Efficiency", value: "94.7%", icon: "Zap", color: "warning" },
                        { label: "Page Fault Rate", value: "142/s", icon: "AlertTriangle", color: "destructive" }
                      ]?.map((metric, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/5">
                          <div className="flex items-center gap-3">
                            <Icon name={metric?.icon} size={20} color={`var(--color-${metric?.color})`} />
                            <span className="text-sm text-muted-foreground">{metric?.label}</span>
                          </div>
                          <span className={`text-sm font-bold text-${metric?.color}`}>{metric?.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="neon-border rounded-lg p-6 bg-card glow-effect">
                    <h3 className="text-lg font-bold text-foreground mb-4 font-headline">System Configuration</h3>
                    <div className="space-y-4">
                      {[
                        { label: "Total Memory", value: "16 GB DDR4", icon: "HardDrive" },
                        { label: "Cache Size", value: "18.25 MB", icon: "Database" },
                        { label: "CPU Cores", value: "8 Cores / 16 Threads", icon: "Cpu" },
                        { label: "Page Size", value: "4 KB", icon: "FileText" }
                      ]?.map((config, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/5">
                          <div className="flex items-center gap-3">
                            <Icon name={config?.icon} size={20} color="var(--color-primary)" />
                            <span className="text-sm text-muted-foreground">{config?.label}</span>
                          </div>
                          <span className="text-sm font-semibold text-foreground">{config?.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="border-t border-border/20 py-8 px-6 bg-card/50">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Icon name="Code2" size={20} color="var(--color-primary)" />
                  <span className="text-sm text-muted-foreground font-body">
                    © {currentYear} CodeForge ACM. All rights reserved.
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Documentation
                  </button>
                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    API Reference
                  </button>
                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Support
                  </button>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
};

export default MemoryAnalyticsHub;