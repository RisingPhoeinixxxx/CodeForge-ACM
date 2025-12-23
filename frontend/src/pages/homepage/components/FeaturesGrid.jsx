import React from 'react';
import Icon from '../../../components/AppIcon';

const FeaturesGrid = () => {
  const features = [
    {
      id: 1,
      icon: "Code2",
      title: "23 Language Support",
      description: "Execute code in Python, JavaScript, C++, Java, Rust, Go, and 17 more languages with near-native performance through WebAssembly integration.",
      color: "var(--color-primary)",
      stats: "23 Languages"
    },
    {
      id: 2,
      icon: "Cpu",
      title: "ACM-Mem Technology",
      description: "Revolutionary Adoptive Co-Managed Memory system optimizing cache utilization, reducing page faults, and maximizing throughput for superior performance.",
      color: "var(--color-accent)",
      stats: "98.7% Cache Hit"
    },
    {
      id: 3,
      icon: "Users",
      title: "Real-Time Collaboration",
      description: "Multi-user coding sessions with live cursors, instant synchronization, and integrated voice chat for seamless team development.",
      color: "var(--color-success)",
      stats: "12K+ Active Users"
    },
    {
      id: 4,
      icon: "BarChart3",
      title: "Performance Analytics",
      description: "Deep insights into CPU usage, memory consumption, execution speed, and optimization opportunities with interactive visualizations.",
      color: "var(--color-warning)",
      stats: "Real-Time Metrics"
    },
    {
      id: 5,
      icon: "Globe",
      title: "Global CDN Network",
      description: "Edge computing infrastructure across 50+ locations ensuring low-latency code execution and collaboration worldwide.",
      color: "var(--color-primary)",
      stats: "50+ Locations"
    },
    {
      id: 6,
      icon: "Shield",
      title: "Enterprise Security",
      description: "Bank-grade encryption, code sandboxing, OAuth 2.0 authentication, and GDPR compliance protecting your intellectual property.",
      color: "var(--color-success)",
      stats: "SOC 2 Certified"
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 glow-effect mb-6">
            <Icon name="Sparkles" size={16} color="var(--color-primary)" />
            <span className="text-sm font-cta text-primary">Cutting-Edge Features</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-4">
            Where Memory Meets Innovation
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Advanced technology stack combining academic research with production-grade tools for the ultimate development experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features?.map((feature) => (
            <div
              key={feature?.id}
              className="group relative p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="mb-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 glow-effect group-hover:glow-effect-strong transition-all duration-300">
                  <Icon name={feature?.icon} size={24} color={feature?.color} />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-headline font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {feature?.title}
              </h3>
              <p className="text-muted-foreground font-body mb-4 leading-relaxed">
                {feature?.description}
              </p>

              {/* Stats Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <div className="w-1.5 h-1.5 rounded-full bg-primary pulse-animation" />
                <span className="text-xs font-headline text-primary">{feature?.stats}</span>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground font-body mb-4">
            Ready to experience the future of collaborative coding?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-cta font-semibold cta-button-primary">
              <Icon name="Rocket" size={20} />
              Start Free Trial
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/20 text-primary font-cta font-semibold cta-button-outline">
              <Icon name="BookOpen" size={20} />
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;