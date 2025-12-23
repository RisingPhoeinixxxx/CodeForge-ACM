import React, { useState } from 'react';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import PerformanceMetricCard from './components/PerformanceMetricCard';
import PerformanceChart from './components/PerformanceChart';
import OptimizationSuggestion from './components/OptimizationSuggestion';
import BottleneckAnalysis from './components/BottleneckAnalysis';
import PerformanceLeaderboard from './components/PerformanceLeaderboard';
import PerformanceAlert from './components/PerformanceAlert';
import ComparativeAnalysis from './components/ComparativeAnalysis';

const PerformanceObservatory = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const timeRangeOptions = [
  { value: '1h', label: 'Last Hour' },
  { value: '24h', label: 'Last 24 Hours' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: 'custom', label: 'Custom Range' }];


  const metricOptions = [
  { value: 'all', label: 'All Metrics' },
  { value: 'cpu', label: 'CPU Usage' },
  { value: 'memory', label: 'Memory Usage' },
  { value: 'execution', label: 'Execution Time' },
  { value: 'throughput', label: 'Throughput' }];


  const performanceMetrics = [
  {
    id: 1,
    icon: "Cpu",
    iconColor: "var(--color-primary)",
    bgColor: "bg-primary/10",
    value: "23.4%",
    label: "CPU Usage",
    trend: -12.3,
    isPositiveTrend: false,
    description: "Average CPU utilization across all cores"
  },
  {
    id: 2,
    icon: "Database",
    iconColor: "var(--color-success)",
    bgColor: "bg-success/10",
    value: "1.2 GB",
    label: "Memory Usage",
    trend: -8.5,
    isPositiveTrend: false,
    description: "Total memory consumption with ACM-Mem optimization"
  },
  {
    id: 3,
    icon: "Zap",
    iconColor: "var(--color-warning)",
    bgColor: "bg-warning/10",
    value: "142ms",
    label: "Avg Execution Time",
    trend: -15.7,
    isPositiveTrend: false,
    description: "Mean execution time for code compilation"
  },
  {
    id: 4,
    icon: "Activity",
    iconColor: "var(--color-accent)",
    bgColor: "bg-accent/10",
    value: "8.4K",
    label: "Throughput",
    trend: 24.6,
    isPositiveTrend: true,
    description: "Requests processed per second"
  }];


  const cpuUsageData = [
  { name: "00:00", usage: 45, threshold: 80 },
  { name: "04:00", usage: 32, threshold: 80 },
  { name: "08:00", usage: 67, threshold: 80 },
  { name: "12:00", usage: 89, threshold: 80 },
  { name: "16:00", usage: 76, threshold: 80 },
  { name: "20:00", usage: 54, threshold: 80 },
  { name: "23:59", usage: 41, threshold: 80 }];


  const memoryTrendData = [
  { name: "Week 1", allocated: 2400, used: 1800, cached: 600 },
  { name: "Week 2", allocated: 2600, used: 2100, cached: 500 },
  { name: "Week 3", allocated: 2300, used: 1700, cached: 600 },
  { name: "Week 4", allocated: 2800, used: 2200, cached: 600 }];


  const executionSpeedData = [
  { name: "Python", before: 245, after: 142 },
  { name: "JavaScript", before: 189, after: 98 },
  { name: "Java", before: 312, after: 187 },
  { name: "C++", before: 156, after: 89 },
  { name: "Go", before: 178, after: 102 }];


  const optimizationSuggestions = [
  {
    id: 1,
    icon: "Lightbulb",
    title: "Optimize Database Query Patterns",
    description: "Multiple N+1 queries detected in user data fetching. Implement batch loading to reduce database calls by 78%.",
    impact: "high",
    improvement: 45,
    timeEstimate: "2-3 hours"
  },
  {
    id: 2,
    icon: "Layers",
    title: "Implement Lazy Loading for Components",
    description: "Large bundle size detected. Code-split heavy components to improve initial load time.",
    impact: "medium",
    improvement: 28,
    timeEstimate: "1-2 hours"
  },
  {
    id: 3,
    icon: "RefreshCw",
    title: "Cache Frequently Accessed Data",
    description: "Repeated API calls for static data. Implement Redis caching layer for 60% faster response times.",
    impact: "high",
    improvement: 52,
    timeEstimate: "3-4 hours"
  },
  {
    id: 4,
    icon: "Minimize2",
    title: "Reduce Memory Footprint",
    description: "Memory leaks detected in event listeners. Proper cleanup can reduce memory usage by 35%.",
    impact: "medium",
    improvement: 35,
    timeEstimate: "1 hour"
  }];


  const bottlenecks = [
  {
    id: 1,
    icon: "AlertTriangle",
    component: "User Authentication Module",
    issue: "High latency in token validation process",
    severity: "critical",
    executionTime: 847,
    memoryUsage: 124,
    detectedAt: "2 hours ago"
  },
  {
    id: 2,
    icon: "AlertCircle",
    component: "Data Processing Pipeline",
    issue: "Inefficient array operations causing CPU spikes",
    severity: "warning",
    executionTime: 523,
    memoryUsage: 89,
    detectedAt: "5 hours ago"
  },
  {
    id: 3,
    icon: "Info",
    component: "Image Rendering Service",
    issue: "Unoptimized image loading affecting performance",
    severity: "info",
    executionTime: 312,
    memoryUsage: 67,
    detectedAt: "1 day ago"
  }];


  const leaderboardEntries = [
  {
    id: 1,
    rank: 1,
    name: "Sarah Chen",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_190b65e1b-1763294953773.png",
    avatarAlt: "Professional headshot of Asian woman with long black hair wearing blue blazer",
    optimizations: 47,
    improvement: 89.4,
    score: 8940
  },
  {
    id: 2,
    rank: 2,
    name: "Marcus Johnson",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12c942d4c-1763294979358.png",
    avatarAlt: "Professional headshot of African American man with short hair in gray suit",
    optimizations: 42,
    improvement: 76.2,
    score: 7620
  },
  {
    id: 3,
    rank: 3,
    name: "Elena Rodriguez",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e51fdac5-1763295037130.png",
    avatarAlt: "Professional headshot of Hispanic woman with brown hair wearing white shirt",
    optimizations: 38,
    improvement: 71.8,
    score: 7180
  },
  {
    id: 4,
    rank: 4,
    name: "David Kim",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11ed5f0d4-1763296334836.png",
    avatarAlt: "Professional headshot of Asian man with glasses wearing black turtleneck",
    optimizations: 35,
    improvement: 68.5,
    score: 6850
  },
  {
    id: 5,
    rank: 5,
    name: "Aisha Patel",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12373229a-1763296003201.png",
    avatarAlt: "Professional headshot of Indian woman with dark hair in professional attire",
    optimizations: 31,
    improvement: 64.3,
    score: 6430
  }];


  const performanceAlerts = [
  {
    id: 1,
    severity: "critical",
    title: "Memory Leak Detected",
    message: "Continuous memory growth detected in WebSocket connection handler. Immediate action required.",
    timestamp: "5 min ago",
    diagnostics: `Memory Usage: 2.4GB → 3.8GB (58% increase)\nAffected Component: WebSocketManager\nLeak Rate: 12MB/minute\nEstimated Time to Critical: 45 minutes`,
    recommendations: [
    "Implement proper event listener cleanup in componentWillUnmount",
    "Review WebSocket connection pooling strategy",
    "Add memory profiling to CI/CD pipeline"]

  },
  {
    id: 2,
    severity: "warning",
    title: "High CPU Usage Spike",
    message: "CPU usage exceeded 85% threshold during peak hours. Consider scaling resources.",
    timestamp: "1 hour ago",
    diagnostics: `Peak CPU: 89.4%\nDuration: 23 minutes\nAffected Services: Code Execution Engine\nConcurrent Users: 1,247`,
    recommendations: [
    "Enable auto-scaling for execution workers",
    "Implement request queuing system",
    "Optimize heavy computation algorithms"]

  },
  {
    id: 3,
    severity: "info",
    title: "Performance Optimization Opportunity",
    message: "Database query patterns suggest potential for 40% improvement with proper indexing.",
    timestamp: "3 hours ago",
    diagnostics: `Slow Queries: 127\nAvg Query Time: 342ms\nMissing Indexes: 8\nPotential Improvement: 40-45%`,
    recommendations: [
    "Add composite index on user_id and created_at",
    "Implement query result caching",
    "Review and optimize JOIN operations"]

  }];


  const comparativeAnalysis = {
    title: "Code Execution Performance",
    period: "Before vs After ACM-Mem Implementation",
    before: {
      value: "342ms",
      label: "Average execution time",
      metrics: [
      { label: "CPU Usage", value: "67%" },
      { label: "Memory", value: "2.4GB" },
      { label: "Cache Hits", value: "45%" }]

    },
    after: {
      value: "142ms",
      label: "Average execution time",
      metrics: [
      { label: "CPU Usage", value: "34%", change: -33 },
      { label: "Memory", value: "1.2GB", change: -50 },
      { label: "Cache Hits", value: "89%", change: 44 }]

    },
    improvement: 58.5
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDIxNywyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 pointer-events-none" />
          
          <div className="relative max-w-7xl mx-auto px-6 py-12">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center glow-effect">
                  <Icon name="Activity" size={28} color="var(--color-primary)" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-foreground font-headline">Performance Observatory</h1>
                  <p className="text-muted-foreground font-body mt-1">Real-time analytics and optimization insights</p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mt-6">
                <Select
                  options={timeRangeOptions}
                  value={selectedTimeRange}
                  onChange={setSelectedTimeRange}
                  placeholder="Select time range"
                  className="w-48" />

                <Select
                  options={metricOptions}
                  value={selectedMetric}
                  onChange={setSelectedMetric}
                  placeholder="Select metric"
                  className="w-48" />

                <Button variant="outline" iconName="Download" iconPosition="left">
                  Export Report
                </Button>
                <Button variant="default" className="cta-button-primary" iconName="RefreshCw" iconPosition="left">
                  Refresh Data
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {performanceMetrics?.map((metric) =>
              <PerformanceMetricCard key={metric?.id} metric={metric} />
              )}
            </div>

            <div className="space-y-6 mb-8">
              {performanceAlerts?.map((alert) =>
              <PerformanceAlert key={alert?.id} alert={alert} />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <PerformanceChart
                title="CPU Usage Over Time"
                data={cpuUsageData}
                type="area"
                dataKeys={["usage", "threshold"]}
                colors={["var(--color-primary)", "var(--color-error)"]} />

              <PerformanceChart
                title="Memory Allocation Trends"
                data={memoryTrendData}
                type="line"
                dataKeys={["allocated", "used", "cached"]}
                colors={["var(--color-primary)", "var(--color-success)", "var(--color-warning)"]} />

            </div>

            <div className="mb-8">
              <PerformanceChart
                title="Execution Speed Comparison"
                data={executionSpeedData}
                type="bar"
                dataKeys={["before", "after"]}
                colors={["var(--color-error)", "var(--color-success)"]} />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <div className="bg-card rounded-lg border border-border/20 neon-border p-6 mb-6">
                  <h2 className="text-xl font-bold text-foreground mb-4 font-headline">AI-Powered Optimization Suggestions</h2>
                  <p className="text-sm text-muted-foreground mb-6">Machine learning analysis of your code patterns</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {optimizationSuggestions?.map((suggestion) =>
                    <OptimizationSuggestion key={suggestion?.id} suggestion={suggestion} />
                    )}
                  </div>
                </div>

                <ComparativeAnalysis comparison={comparativeAnalysis} />
              </div>

              <div className="space-y-6">
                <PerformanceLeaderboard entries={leaderboardEntries} />
                
                <div className="bg-card rounded-lg border border-border/20 neon-border p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4 font-headline">Bottleneck Analysis</h3>
                  <div className="space-y-4">
                    {bottlenecks?.map((bottleneck) =>
                    <BottleneckAnalysis key={bottleneck?.id} bottleneck={bottleneck} />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border/20 neon-border p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-foreground font-headline">Global Performance Network</h2>
                  <p className="text-sm text-muted-foreground mt-1">Real-time performance across worldwide servers</p>
                </div>
                <Button variant="outline" size="sm" iconName="Globe" iconPosition="left">
                  View Map
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                { region: "North America", latency: "12ms", status: "optimal" },
                { region: "Europe", latency: "18ms", status: "optimal" },
                { region: "Asia Pacific", latency: "24ms", status: "good" },
                { region: "South America", latency: "31ms", status: "good" }]?.
                map((server, index) =>
                <div key={index} className="bg-background/50 rounded-lg p-4 border border-border/10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full ${server?.status === 'optimal' ? 'bg-success' : 'bg-warning'} breathing-effect`} />
                      <span className="text-xs text-muted-foreground">{server?.region}</span>
                    </div>
                    <p className="text-lg font-bold text-foreground">{server?.latency}</p>
                    <p className="text-xs text-muted-foreground capitalize">{server?.status}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default PerformanceObservatory;