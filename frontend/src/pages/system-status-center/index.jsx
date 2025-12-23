import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import SystemHealthOverview from './components/SystemHealthOverview';
import SystemMetricsCard from './components/SystemMetricsCard';
import ServerLocationCard from './components/ServerLocationCard';
import ServiceStatusCard from './components/ServiceStatusCard';
import IncidentTimeline from './components/IncidentTimeline';
import MaintenanceSchedule from './components/MaintenanceSchedule';
import PerformanceSLATracker from './components/PerformanceSLATracker';
import RegionalLatencyMap from './components/RegionalLatencyMap';

const SystemStatusCenter = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const systemMetrics = [
    {
      id: 1,
      title: "API Response Time",
      value: "42",
      unit: "ms",
      status: "operational",
      trend: -5.2,
      icon: "Zap",
      description: "Average response time across all endpoints"
    },
    {
      id: 2,
      title: "Active Connections",
      value: "12,847",
      unit: "users",
      status: "operational",
      trend: 12.8,
      icon: "Users",
      description: "Real-time active user connections"
    },
    {
      id: 3,
      title: "CPU Usage",
      value: "34",
      unit: "%",
      status: "operational",
      trend: 2.1,
      icon: "Cpu",
      description: "Average CPU utilization across servers"
    },
    {
      id: 4,
      title: "Memory Usage",
      value: "68",
      unit: "%",
      status: "operational",
      trend: -1.5,
      icon: "Database",
      description: "System-wide memory consumption"
    },
    {
      id: 5,
      title: "Network Throughput",
      value: "2.4",
      unit: "GB/s",
      status: "operational",
      trend: 8.3,
      icon: "Network",
      description: "Total network data transfer rate"
    },
    {
      id: 6,
      title: "Error Rate",
      value: "0.02",
      unit: "%",
      status: "operational",
      trend: -15.7,
      icon: "AlertTriangle",
      description: "System-wide error occurrence rate"
    }
  ];

  const serverLocations = [
    {
      id: 1,
      region: "North America East",
      location: "New York, USA",
      status: "operational",
      latency: 12,
      uptime: 99.99,
      load: 42,
      connections: 3847
    },
    {
      id: 2,
      region: "North America West",
      location: "San Francisco, USA",
      status: "operational",
      latency: 18,
      uptime: 99.98,
      load: 38,
      connections: 2956
    },
    {
      id: 3,
      region: "Europe West",
      location: "London, UK",
      status: "operational",
      latency: 24,
      uptime: 99.97,
      load: 56,
      connections: 4123
    },
    {
      id: 4,
      region: "Europe Central",
      location: "Frankfurt, Germany",
      status: "operational",
      latency: 28,
      uptime: 99.99,
      load: 48,
      connections: 3654
    },
    {
      id: 5,
      region: "Asia Pacific",
      location: "Singapore",
      status: "operational",
      latency: 45,
      uptime: 99.96,
      load: 62,
      connections: 5234
    },
    {
      id: 6,
      region: "Asia East",
      location: "Tokyo, Japan",
      status: "operational",
      latency: 52,
      uptime: 99.98,
      load: 54,
      connections: 4567
    }
  ];

  const services = [
    {
      id: 1,
      name: "Code Execution Engine",
      status: "operational",
      description: "WebAssembly-based multi-language code execution",
      lastChecked: "2 minutes ago",
      responseTime: 38,
      icon: "Code2"
    },
    {
      id: 2,
      name: "Real-Time WebSocket",
      status: "operational",
      description: "Live collaboration and performance monitoring",
      lastChecked: "1 minute ago",
      responseTime: 24,
      icon: "Radio"
    },
    {
      id: 3,
      name: "ACM-Mem Analytics",
      status: "operational",
      description: "Memory management and performance tracking",
      lastChecked: "3 minutes ago",
      responseTime: 45,
      icon: "Activity"
    },
    {
      id: 4,
      name: "API Gateway",
      status: "operational",
      description: "Microservices routing and load balancing",
      lastChecked: "1 minute ago",
      responseTime: 32,
      icon: "Server"
    },
    {
      id: 5,
      name: "Authentication Service",
      status: "operational",
      description: "OAuth 2.0 and JWT token management",
      lastChecked: "2 minutes ago",
      responseTime: 28,
      icon: "Shield"
    },
    {
      id: 6,
      name: "CDN Network",
      status: "operational",
      description: "Global content delivery and edge computing",
      lastChecked: "4 minutes ago",
      responseTime: 18,
      icon: "Globe"
    }
  ];

  const incidents = [
    {
      id: 1,
      title: "Elevated API Latency in EU Region",
      description: "Temporary increase in response times due to high traffic volume. Issue resolved by scaling additional server instances.",
      severity: "minor",
      date: "Nov 18, 2025",
      duration: "23 minutes",
      status: "resolved"
    },
    {
      id: 2,
      title: "WebSocket Connection Interruptions",
      description: "Brief disconnections affecting real-time collaboration features. Root cause identified as network routing issue.",
      severity: "major",
      date: "Nov 15, 2025",
      duration: "1 hour 12 minutes",
      status: "resolved"
    },
    {
      id: 3,
      title: "Code Execution Timeout Issues",
      description: "Some users experienced timeout errors during code execution. Fixed by optimizing resource allocation.",
      severity: "minor",
      date: "Nov 12, 2025",
      duration: "45 minutes",
      status: "resolved"
    },
    {
      id: 4,
      title: "Database Performance Degradation",
      description: "Slow query performance affecting analytics dashboard. Resolved through query optimization and index updates.",
      severity: "major",
      date: "Nov 08, 2025",
      duration: "2 hours 34 minutes",
      status: "resolved"
    }
  ];

  const maintenanceSchedules = [
    {
      id: 1,
      title: "Database Cluster Upgrade",
      description: "Upgrading database infrastructure to improve performance and reliability",
      type: "planned",
      startTime: "Nov 25, 2025 02:00 UTC",
      duration: "4 hours",
      affectedServices: ["ACM-Mem Analytics", "API Gateway", "Code Execution Engine"]
    },
    {
      id: 2,
      title: "Security Patch Deployment",
      description: "Applying critical security updates across all server infrastructure",
      type: "planned",
      startTime: "Nov 28, 2025 03:00 UTC",
      duration: "2 hours",
      affectedServices: ["Authentication Service", "API Gateway"]
    },
    {
      id: 3,
      title: "CDN Network Optimization",
      description: "Implementing edge computing improvements for faster content delivery",
      type: "planned",
      startTime: "Dec 02, 2025 01:00 UTC",
      duration: "3 hours",
      affectedServices: ["CDN Network", "Code Execution Engine"]
    }
  ];

  const slaMetrics = [
    {
      id: 1,
      name: "System Uptime",
      current: 99.98,
      target: 99.90,
      thisMonth: 99.98,
      lastMonth: 99.97
    },
    {
      id: 2,
      name: "API Availability",
      current: 99.99,
      target: 99.95,
      thisMonth: 99.99,
      lastMonth: 99.98
    },
    {
      id: 3,
      name: "Response Time SLA",
      current: 99.95,
      target: 99.90,
      thisMonth: 99.95,
      lastMonth: 99.94
    },
    {
      id: 4,
      name: "Error Rate Compliance",
      current: 99.97,
      target: 99.90,
      thisMonth: 99.97,
      lastMonth: 99.96
    }
  ];

  const regionalLatency = [
    {
      id: 1,
      name: "North America",
      location: "New York, USA",
      latency: 15,
      packetLoss: 0.01,
      jitter: 2
    },
    {
      id: 2,
      name: "Europe",
      location: "Frankfurt, Germany",
      latency: 26,
      packetLoss: 0.02,
      jitter: 3
    },
    {
      id: 3,
      name: "Asia Pacific",
      location: "Singapore",
      latency: 48,
      packetLoss: 0.03,
      jitter: 4
    },
    {
      id: 4,
      name: "South America",
      location: "São Paulo, Brazil",
      latency: 82,
      packetLoss: 0.05,
      jitter: 6
    },
    {
      id: 5,
      name: "Middle East",
      location: "Dubai, UAE",
      latency: 65,
      packetLoss: 0.04,
      jitter: 5
    },
    {
      id: 6,
      name: "Australia",
      location: "Sydney, Australia",
      latency: 92,
      packetLoss: 0.06,
      jitter: 7
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground font-headline mb-2">
                  System Status Center
                </h1>
                <p className="text-muted-foreground">
                  Real-time platform health monitoring and performance analytics
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Current Time (UTC)</p>
                <p className="text-xl font-bold text-primary font-headline">
                  {currentTime?.toLocaleTimeString('en-US', { hour12: false })}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <SystemHealthOverview
              overallStatus="operational"
              lastUpdated="Just now"
              activeIncidents={0}
              scheduledMaintenance={3}
            />

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Activity" size={20} color="var(--color-primary)" />
                </div>
                <h2 className="text-2xl font-bold text-foreground font-headline">System Metrics</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {systemMetrics?.map((metric) => (
                  <SystemMetricsCard key={metric?.id} {...metric} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Server" size={20} color="var(--color-primary)" />
                </div>
                <h2 className="text-2xl font-bold text-foreground font-headline">Server Locations</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serverLocations?.map((location) => (
                  <ServerLocationCard key={location?.id} {...location} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Layers" size={20} color="var(--color-primary)" />
                </div>
                <h2 className="text-2xl font-bold text-foreground font-headline">Service Status</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services?.map((service) => (
                  <ServiceStatusCard key={service?.id} {...service} />
                ))}
              </div>
            </div>

            <RegionalLatencyMap regions={regionalLatency} />

            <PerformanceSLATracker slaMetrics={slaMetrics} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <IncidentTimeline incidents={incidents} />
              <MaintenanceSchedule schedules={maintenanceSchedules} />
            </div>

            <div className="bg-card rounded-lg p-6 neon-border glow-effect">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Bell" size={20} color="var(--color-primary)" />
                </div>
                <h2 className="text-xl font-bold text-foreground font-headline">Status Notifications</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Subscribe to receive real-time notifications about system status changes, incidents, and scheduled maintenance.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="cta-button cta-button-primary">
                  <Icon name="Mail" size={16} className="mr-2" />
                  Email Notifications
                </button>
                <button className="cta-button cta-button-outline">
                  <Icon name="Smartphone" size={16} className="mr-2" />
                  SMS Alerts
                </button>
                <button className="cta-button cta-button-outline">
                  <Icon name="Webhook" size={16} className="mr-2" />
                  Webhook Integration
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-card border-t border-border/20 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="Code2" size={20} color="var(--color-primary)" />
              </div>
              <span className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} CodeForge ACM. All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Status API
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Documentation
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SystemStatusCenter;