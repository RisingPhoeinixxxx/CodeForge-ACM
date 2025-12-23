import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const features = [
    "23 programming languages supported",
    "Real-time collaboration tools",
    "Advanced performance analytics",
    "Global CDN infrastructure",
    "Enterprise-grade security",
    "Unlimited code executions"
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-background to-secondary/20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 glow-effect mb-6">
              <Icon name="Rocket" size={16} color="var(--color-primary)" />
              <span className="text-sm font-cta text-primary">Start Your Journey</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-6 leading-tight">
              Ready to Transform Your
              <span className="block text-primary glow-effect-strong">Development Workflow?</span>
            </h2>

            <p className="text-xl text-muted-foreground font-body mb-8 leading-relaxed">
              Join thousands of developers worldwide who are already experiencing the power of ACM-Mem technology and real-time collaboration.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features?.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-success/20 border border-success/40 flex items-center justify-center">
                    <Icon name="Check" size={12} color="var(--color-success)" />
                  </div>
                  <span className="text-sm text-foreground font-body">{feature}</span>
                </div>
              ))}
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
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
              >
                Schedule Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-border/20">
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={20} color="var(--color-success)" />
                <span className="text-sm text-muted-foreground font-body">SOC 2 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Lock" size={20} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground font-body">GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Award" size={20} color="var(--color-accent)" />
                <span className="text-sm text-muted-foreground font-body">99.9% Uptime</span>
              </div>
            </div>
          </div>

          {/* Right Content - Pricing Cards */}
          <div className="space-y-6">
            {/* Free Tier */}
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-headline font-bold text-foreground mb-1">Free Tier</h3>
                  <p className="text-sm text-muted-foreground font-body">Perfect for getting started</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-headline font-bold text-foreground">$0</p>
                  <p className="text-xs text-muted-foreground font-body">forever</p>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                {[
                  "5 concurrent executions",
                  "Basic performance analytics",
                  "Community support",
                  "Public code sharing"
                ]?.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                    <Icon name="Check" size={14} color="var(--color-success)" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
                Get Started Free
              </Button>
            </div>

            {/* Pro Tier */}
            <div className="relative p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary glow-effect-strong">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-headline font-bold">
                  <Icon name="Star" size={12} />
                  Most Popular
                </span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-headline font-bold text-foreground mb-1">Pro</h3>
                  <p className="text-sm text-muted-foreground font-body">For professional developers</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-headline font-bold text-primary">$29</p>
                  <p className="text-xs text-muted-foreground font-body">per month</p>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                {[
                  "Unlimited executions",
                  "Advanced analytics & insights",
                  "Real-time collaboration",
                  "Priority support",
                  "Private repositories",
                  "Custom integrations"
                ]?.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-foreground font-body">
                    <Icon name="Check" size={14} color="var(--color-primary)" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="default" fullWidth className="cta-button-primary" iconName="Rocket" iconPosition="right">
                Start Pro Trial
              </Button>
            </div>

            {/* Enterprise */}
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-headline font-bold text-foreground mb-1">Enterprise</h3>
                  <p className="text-sm text-muted-foreground font-body">For teams and organizations</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-headline font-bold text-foreground">Custom</p>
                  <p className="text-xs text-muted-foreground font-body">pricing</p>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                {[
                  "Everything in Pro",
                  "Dedicated infrastructure",
                  "SLA guarantees",
                  "Custom security policies",
                  "24/7 premium support"
                ]?.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                    <Icon name="Check" size={14} color="var(--color-accent)" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" fullWidth iconName="Mail" iconPosition="right">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;