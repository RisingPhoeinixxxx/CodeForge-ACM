import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [activeCodeLine, setActiveCodeLine] = useState(0);
  const [metrics, setMetrics] = useState({
    activeUsers: 12847,
    executionsToday: 45632,
    avgResponseTime: 23
  });

  const codeLines = [
    "// Initializing ACM-Mem optimization engine...",
    "const memoryManager = new ACMMemory();",
    "memoryManager.allocate({ size: 2048, priority: 'high' });",
    "// Cache hit ratio: 98.7% | Throughput: 15.2K ops/sec",
    "console.log('Performance optimized successfully ✓');"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCodeLine((prev) => (prev + 1) % codeLines?.length);
      setMetrics(prev => ({
        activeUsers: prev?.activeUsers + Math.floor(Math.random() * 10 - 5),
        executionsToday: prev?.executionsToday + Math.floor(Math.random() * 20),
        avgResponseTime: Math.max(15, Math.min(30, prev?.avgResponseTime + Math.random() * 2 - 1))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }} />
      </div>
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)]?.map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full glow-effect"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 glow-effect">
              <Icon name="Zap" size={16} color="var(--color-primary)" />
              <span className="text-sm font-cta text-primary">Real-time Performance, Real Results</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-headline font-bold text-foreground leading-tight">
              Code at the
              <span className="block text-primary glow-effect-strong"> Speed of Thought</span>
            </h1>

            <p className="text-xl text-muted-foreground font-body leading-relaxed">
              Revolutionary collaborative coding environment combining ACM-Mem technology with multi-language execution, real-time analytics, and global community collaboration.
            </p>

            {/* Real-time Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-card/50 border border-border/20 neon-border">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Users" size={16} color="var(--color-success)" />
                  <span className="text-xs text-muted-foreground font-body">Active Now</span>
                </div>
                <p className="text-2xl font-headline font-bold text-foreground">{metrics?.activeUsers?.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/20 neon-border">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Code2" size={16} color="var(--color-primary)" />
                  <span className="text-xs text-muted-foreground font-body">Executions</span>
                </div>
                <p className="text-2xl font-headline font-bold text-foreground">{metrics?.executionsToday?.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/20 neon-border">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Gauge" size={16} color="var(--color-accent)" />
                  <span className="text-xs text-muted-foreground font-body">Avg Speed</span>
                </div>
                <p className="text-2xl font-headline font-bold text-foreground">{metrics?.avgResponseTime?.toFixed(1)}ms</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="default"
                size="lg"
                className="cta-button-primary"
                iconName="Rocket"
                iconPosition="left"
              >
                Launch Sandbox
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={20} color="var(--color-success)" />
                <span className="text-sm text-muted-foreground font-body">Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Globe" size={20} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground font-body">Global CDN</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Zap" size={20} color="var(--color-accent)" />
                <span className="text-sm text-muted-foreground font-body">23 Languages</span>
              </div>
            </div>
          </div>

          {/* Right Content - Code Visualization */}
          <div className="relative">
            <div className="relative p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-primary/20 glow-effect">
              {/* Terminal Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-success" />
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Terminal" size={16} color="var(--color-primary)" />
                  <span className="text-xs text-muted-foreground font-headline">ACM-Mem Engine v2.1</span>
                </div>
              </div>

              {/* Code Display */}
              <div className="space-y-2 font-headline text-sm">
                {codeLines?.map((line, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-500 ${
                      index === activeCodeLine
                        ? 'text-primary glow-effect'
                        : index < activeCodeLine
                        ? 'text-success/70' :'text-muted-foreground/50'
                    }`}
                  >
                    <span className="text-muted-foreground mr-4">{index + 1}</span>
                    {line}
                  </div>
                ))}
              </div>

              {/* Performance Indicator */}
              <div className="mt-6 pt-4 border-t border-border/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success pulse-animation" />
                    <span className="text-xs text-success font-body">Execution Complete</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-headline">Runtime: 0.{Math.floor(Math.random() * 900 + 100)}s</span>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -right-4 top-1/4 p-4 rounded-lg bg-card border border-success/20 glow-effect breathing-effect">
              <div className="flex items-center gap-2 mb-1">
                <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                <span className="text-xs text-muted-foreground font-body">Cache Hit</span>
              </div>
              <p className="text-xl font-headline font-bold text-success">98.7%</p>
            </div>

            <div className="absolute -left-4 bottom-1/4 p-4 rounded-lg bg-card border border-primary/20 glow-effect breathing-effect" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2 mb-1">
                <Icon name="Cpu" size={16} color="var(--color-primary)" />
                <span className="text-xs text-muted-foreground font-body">Throughput</span>
              </div>
              <p className="text-xl font-headline font-bold text-primary">15.2K/s</p>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.8; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;