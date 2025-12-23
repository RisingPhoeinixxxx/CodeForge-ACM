import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    product: [
      { label: 'Code Sandbox', path: '/code-sandbox' },
      { label: 'Memory Analytics', path: '/memory-analytics-hub' },
      { label: 'Performance Observatory', path: '/performance-observatory' },
      { label: 'Community Hub', path: '/community-hub' }
    ],
    company: [
      { label: 'About Us', path: '/homepage' },
      { label: 'Careers', path: '/homepage' },
      { label: 'Blog', path: '/homepage' },
      { label: 'Press Kit', path: '/homepage' }
    ],
    resources: [
      { label: 'Documentation', path: '/homepage' },
      { label: 'API Reference', path: '/homepage' },
      { label: 'Tutorials', path: '/homepage' },
      { label: 'System Status', path: '/system-status-center' }
    ],
    legal: [
      { label: 'Privacy Policy', path: '/homepage' },
      { label: 'Terms of Service', path: '/homepage' },
      { label: 'Security', path: '/homepage' },
      { label: 'Compliance', path: '/homepage' }
    ]
  };

  const socialLinks = [
    { icon: 'Github', label: 'GitHub', url: '#' },
    { icon: 'Twitter', label: 'Twitter', url: '#' },
    { icon: 'Linkedin', label: 'LinkedIn', url: '#' },
    { icon: 'Youtube', label: 'YouTube', url: '#' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-background to-secondary/20 border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/homepage" className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center glow-effect">
                <Icon name="Code2" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-xl font-headline font-bold text-foreground">CodeForge ACM</span>
            </Link>
            <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">
              Revolutionary collaborative coding environment combining ACM-Mem technology with real-time performance analytics.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks?.map((social) => (
                <a
                  key={social?.label}
                  href={social?.url}
                  aria-label={social?.label}
                  className="w-10 h-10 rounded-lg bg-card border border-border/20 neon-border hover:border-primary/40 flex items-center justify-center transition-all duration-300"
                >
                  <Icon name={social?.icon} size={18} color="var(--color-muted-foreground)" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-headline font-bold text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks?.product?.map((link) => (
                <li key={link?.label}>
                  <Link
                    to={link?.path}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-headline font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks?.company?.map((link) => (
                <li key={link?.label}>
                  <Link
                    to={link?.path}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-sm font-headline font-bold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks?.resources?.map((link) => (
                <li key={link?.label}>
                  <Link
                    to={link?.path}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-headline font-bold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks?.legal?.map((link) => (
                <li key={link?.label}>
                  <Link
                    to={link?.path}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border mb-12">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-lg font-headline font-bold text-foreground mb-2">
                Stay Updated
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                Get the latest updates on features, performance improvements, and community highlights.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border/20 text-foreground font-body text-sm focus:outline-none focus:border-primary/40 transition-colors"
              />
              <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-cta font-semibold text-sm cta-button-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-body">
              © {currentYear} CodeForge ACM. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success pulse-animation" />
                <span className="text-xs text-muted-foreground font-body">All Systems Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={14} color="var(--color-success)" />
                <span className="text-xs text-muted-foreground font-body">SOC 2 Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;