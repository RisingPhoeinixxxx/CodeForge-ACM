import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityShowcase = () => {
  const featuredProjects = [
  {
    id: 1,
    title: "Distributed Cache Optimizer",
    description: "High-performance caching system with ACM-Mem integration achieving 99.2% hit ratio across distributed nodes.",
    author: "Sarah Chen",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_190b65e1b-1763294953773.png",
    avatarAlt: "Professional headshot of Asian woman with long black hair wearing blue blazer",
    language: "Rust",
    stars: 2847,
    forks: 432,
    contributors: 23,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_127af6682-1763634417767.png",
    imageAlt: "Abstract visualization of distributed network nodes with glowing connections representing cache optimization system"
  },
  {
    id: 2,
    title: "Real-Time Analytics Engine",
    description: "Stream processing framework with sub-millisecond latency for high-frequency trading and IoT applications.",
    author: "Marcus Rodriguez",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_143b978a3-1763294952544.png",
    avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    language: "Go",
    stars: 1923,
    forks: 287,
    contributors: 18,
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3",
    imageAlt: "Dynamic dashboard displaying real-time analytics graphs and charts with streaming data visualization"
  },
  {
    id: 3,
    title: "ML Training Pipeline",
    description: "Optimized machine learning training infrastructure with automated memory management and GPU acceleration.",
    author: "Priya Sharma",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_103114392-1763294966758.png",
    avatarAlt: "Professional headshot of Indian woman with shoulder-length brown hair wearing white blouse",
    language: "Python",
    stars: 3156,
    forks: 521,
    contributors: 31,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bf1cb2f9-1763634415954.png",
    imageAlt: "Neural network visualization with interconnected nodes and data flow representing machine learning pipeline"
  }];


  const testimonials = [
  {
    id: 1,
    name: "Dr. James Wilson",
    role: "Chief Architect, TechCorp",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_130504d21-1763295915180.png",
    avatarAlt: "Professional headshot of Caucasian man with gray hair and glasses wearing dark suit",
    content: "CodeForge ACM has revolutionized our development workflow. The ACM-Mem technology reduced our memory overhead by 40% while improving throughput by 3x. It's a game-changer for high-performance computing.",
    rating: 5
  },
  {
    id: 2,
    name: "Lisa Anderson",
    role: "Senior Developer, DataFlow Inc",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c5eb1cd7-1763297386088.png",
    avatarAlt: "Professional headshot of Caucasian woman with red hair wearing gray blazer",
    content: "The real-time collaboration features are incredible. Our distributed team can now work on complex algorithms simultaneously with zero latency. The performance analytics help us optimize every line of code.",
    rating: 5
  },
  {
    id: 3,
    name: "Raj Patel",
    role: "CTO, CloudScale Systems",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1906b47b8-1763294374769.png",
    avatarAlt: "Professional headshot of Indian man with black hair and beard wearing blue shirt",
    content: "We migrated our entire infrastructure to CodeForge ACM and saw immediate results. The global CDN ensures our developers worldwide have consistent performance. Best investment we\'ve made this year.",
    rating: 5
  }];


  return (
    <section className="relative py-24 bg-gradient-to-b from-secondary/10 to-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20 glow-effect mb-6">
            <Icon name="Users" size={16} color="var(--color-success)" />
            <span className="text-sm font-cta text-success">Community Powered</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-4">
            Featured Community Projects
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Discover innovative solutions built by developers worldwide using CodeForge ACM technology.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {featuredProjects?.map((project) =>
          <div
            key={project?.id}
            className="group rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300 overflow-hidden">

              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                src={project?.image}
                alt={project?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm text-xs font-headline text-primary-foreground">
                    <Icon name="Code" size={12} />
                    {project?.language}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-headline font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project?.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
                  {project?.description}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/20">
                  <Image
                  src={project?.avatar}
                  alt={project?.avatarAlt}
                  className="w-8 h-8 rounded-full border border-primary/20" />

                  <span className="text-sm font-body text-foreground">{project?.author}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
                  <div className="flex items-center gap-1">
                    <Icon name="Star" size={14} color="var(--color-warning)" />
                    <span>{project?.stars?.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="GitFork" size={14} />
                    <span>{project?.forks}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Users" size={14} />
                    <span>{project?.contributors}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Testimonials Section */}
        <div className="mb-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-headline font-bold text-foreground mb-3">
              Trusted by Industry Leaders
            </h3>
            <p className="text-lg text-muted-foreground font-body">
              See what developers and organizations are saying about CodeForge ACM
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials?.map((testimonial) =>
            <div
              key={testimonial?.id}
              className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border hover:border-primary/40 transition-all duration-300">

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) =>
                <Icon key={i} name="Star" size={16} color="var(--color-warning)" />
                )}
                </div>

                {/* Content */}
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  "{testimonial?.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/20">
                  <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.avatarAlt}
                  className="w-12 h-12 rounded-full border-2 border-primary/20" />

                  <div>
                    <p className="font-headline font-semibold text-foreground">{testimonial?.name}</p>
                    <p className="text-sm text-muted-foreground font-body">{testimonial?.role}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
          { label: 'Active Developers', value: '12,847', icon: 'Users', color: 'var(--color-primary)' },
          { label: 'Projects Created', value: '45,632', icon: 'FolderGit2', color: 'var(--color-success)' },
          { label: 'Code Executions', value: '2.3M', icon: 'Play', color: 'var(--color-accent)' },
          { label: 'Global Regions', value: '127', icon: 'Globe', color: 'var(--color-warning)' }]?.
          map((stat, index) =>
          <div
            key={index}
            className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 neon-border text-center">

              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 glow-effect mb-3">
                <Icon name={stat?.icon} size={24} color={stat?.color} />
              </div>
              <p className="text-3xl font-headline font-bold text-foreground mb-1">{stat?.value}</p>
              <p className="text-sm text-muted-foreground font-body">{stat?.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default CommunityShowcase;