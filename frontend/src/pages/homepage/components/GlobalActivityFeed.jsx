import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GlobalActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState('recent');

  const mockActivities = [
  {
    id: 1,
    user: "Sarah Chen",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_190b65e1b-1763294953773.png",
    avatarAlt: "Professional headshot of Asian woman with long black hair wearing blue blazer",
    action: "optimized memory allocation",
    project: "ML Training Pipeline",
    language: "Python",
    improvement: "+47% throughput",
    timestamp: "2 minutes ago",
    location: "San Francisco, USA"
  },
  {
    id: 2,
    user: "Marcus Rodriguez",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_143b978a3-1763294952544.png",
    avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    action: "completed code review",
    project: "Distributed Cache System",
    language: "Rust",
    improvement: "98.9% cache hit",
    timestamp: "5 minutes ago",
    location: "Barcelona, Spain"
  },
  {
    id: 3,
    user: "Priya Sharma",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_103114392-1763294966758.png",
    avatarAlt: "Professional headshot of Indian woman with shoulder-length brown hair wearing white blouse",
    action: "deployed optimization",
    project: "Real-time Analytics Engine",
    language: "Go",
    improvement: "-23ms latency",
    timestamp: "8 minutes ago",
    location: "Bangalore, India"
  },
  {
    id: 4,
    user: "Alex Kim",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1492f82da-1763294445019.png",
    avatarAlt: "Professional headshot of Korean man with glasses and black hair in gray suit",
    action: "shared algorithm",
    project: "Graph Processing Framework",
    language: "C++",
    improvement: "3.2x faster",
    timestamp: "12 minutes ago",
    location: "Seoul, South Korea"
  },
  {
    id: 5,
    user: "Emma Wilson",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bc1f2fd2-1763297375501.png",
    avatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing black blazer",
    action: "started collaboration",
    project: "Microservices Architecture",
    language: "JavaScript",
    improvement: "5 contributors",
    timestamp: "15 minutes ago",
    location: "London, UK"
  }];


  useEffect(() => {
    setActivities(mockActivities);
    const interval = setInterval(() => {
      setActivities((prev) => {
        const newActivity = {
          ...mockActivities?.[Math.floor(Math.random() * mockActivities?.length)],
          id: Date.now(),
          timestamp: "Just now"
        };
        return [newActivity, ...prev?.slice(0, 4)];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const tabs = [
  { id: 'recent', label: 'Recent Activity', icon: 'Activity' },
  { id: 'trending', label: 'Trending Projects', icon: 'TrendingUp' },
  { id: 'global', label: 'Global Stats', icon: 'Globe' }];


  return (
    <section className="relative py-24 bg-gradient-to-b from-secondary/10 to-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20 glow-effect mb-6">
            <Icon name="Radio" size={16} color="var(--color-success)" />
            <span className="text-sm font-cta text-success">Live Global Activity</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-4">
            Real-Time Developer Network
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Join thousands of developers worldwide optimizing code and collaborating in real-time.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs?.map((tab) =>
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-cta font-semibold transition-all duration-300 ${
            activeTab === tab?.id ?
            'bg-primary text-primary-foreground glow-effect-strong' :
            'bg-card/50 text-muted-foreground border border-border/20 hover:border-primary/40'}`
            }>

              <Icon name={tab?.icon} size={18} />
              {tab?.label}
            </button>
          )}
        </div>

        {/* Activity Feed */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Activity List */}
          <div className="space-y-4">
            {activities?.map((activity, index) =>
            <div
              key={activity?.id}
              className="p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300"
              style={{
                animation: index === 0 ? 'slideIn 500ms ease-out' : 'none'
              }}>

                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <Image
                    src={activity?.avatar}
                    alt={activity?.avatarAlt}
                    className="w-12 h-12 rounded-full border-2 border-primary/20" />

                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-success border-2 border-card pulse-animation" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="font-headline font-semibold text-foreground">
                          {activity?.user}
                        </p>
                        <p className="text-sm text-muted-foreground font-body">
                          {activity?.action} in <span className="text-primary">{activity?.project}</span>
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground font-body whitespace-nowrap">
                        {activity?.timestamp}
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary/10 border border-primary/20 text-xs font-headline text-primary">
                        <Icon name="Code" size={12} />
                        {activity?.language}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-success/10 border border-success/20 text-xs font-headline text-success">
                        <Icon name="TrendingUp" size={12} />
                        {activity?.improvement}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-muted/50 text-xs font-body text-muted-foreground">
                        <Icon name="MapPin" size={12} />
                        {activity?.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Global Stats Panel */}
          <div className="space-y-6">
            {/* World Map Visualization */}
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-headline font-bold text-foreground">Global Distribution</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success pulse-animation" />
                  <span className="text-xs text-success font-body">Live</span>
                </div>
              </div>
              <div className="aspect-video rounded-lg bg-secondary/20 border border-border/10 flex items-center justify-center mb-4">
                <Icon name="Globe" size={64} color="var(--color-primary)" className="opacity-20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-xs text-muted-foreground font-body mb-1">Active Regions</p>
                  <p className="text-2xl font-headline font-bold text-primary">127</p>
                </div>
                <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                  <p className="text-xs text-muted-foreground font-body mb-1">Collaborations</p>
                  <p className="text-2xl font-headline font-bold text-success">3,847</p>
                </div>
              </div>
            </div>

            {/* Top Languages */}
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border">
              <h3 className="text-lg font-headline font-bold text-foreground mb-4">Top Languages Today</h3>
              <div className="space-y-3">
                {[
                { lang: 'Python', usage: 87, color: 'var(--color-primary)' },
                { lang: 'JavaScript', usage: 76, color: 'var(--color-warning)' },
                { lang: 'Rust', usage: 64, color: 'var(--color-accent)' },
                { lang: 'Go', usage: 52, color: 'var(--color-success)' }]?.
                map((item) =>
                <div key={item?.lang}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-headline text-foreground">{item?.lang}</span>
                      <span className="text-xs font-body text-muted-foreground">{item?.usage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
                      <div
                      className="h-full rounded-full glow-effect transition-all duration-500"
                      style={{
                        width: `${item?.usage}%`,
                        backgroundColor: item?.color
                      }} />

                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>);

};

export default GlobalActivityFeed;